import { useEffect } from "react";
import { jsPDF } from "jspdf";
import { analyzeMedia } from "../lib/api.js";
import { clearUser, getStoredUser } from "../lib/auth.js";
import { legacyHtml } from "../lib/legacyHtml.js";

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.innerText = value;
}

function setDisplay(id, value) {
  const element = document.getElementById(id);
  if (element) element.style.display = value;
}

function setWidth(id, value) {
  const element = document.getElementById(id);
  if (element) element.style.width = value;
}

function setHidden(id, hidden) {
  const element = document.getElementById(id);
  if (!element) return;
  element.classList.toggle("hidden", hidden);
}

function setUploadBusy(isBusy) {
  const fileInput = document.getElementById("fileInput");
  const demoBtn = document.getElementById("demoBtn");
  const uploadShell = fileInput?.closest("label") || document.getElementById("uploadContent")?.parentElement;

  if (fileInput) fileInput.disabled = isBusy;
  if (demoBtn) demoBtn.disabled = isBusy;
  uploadShell?.classList.toggle("securevision-upload-busy", isBusy);
}

export default function HomePage() {
  useEffect(() => {
    let demoMode = false;
    let previewUrl = "";

    const fileInput = document.getElementById("fileInput");
    const demoBtn = document.getElementById("demoBtn");
    const header = document.querySelector("header");
    const headerInner = header?.querySelector("div");

    const mobileToggle = document.createElement("button");
    mobileToggle.type = "button";
    mobileToggle.className = "securevision-mobile-toggle";
    mobileToggle.setAttribute("aria-label", "Open navigation menu");
    mobileToggle.setAttribute("aria-expanded", "false");
    mobileToggle.innerHTML = '<span></span><span></span><span></span>';

    const mobileMenu = document.createElement("div");
    mobileMenu.className = "securevision-mobile-menu";
    mobileMenu.innerHTML = `
      <a href="/" class="securevision-mobile-menu-link">Home</a>
      <a href="#solutions" class="securevision-mobile-menu-link">Solutions</a>
      <a href="#features" class="securevision-mobile-menu-link">Features</a>
      <a href="#connect" class="securevision-mobile-menu-link">Connect</a>
      <div class="securevision-mobile-auth"></div>
    `;

    if (header && headerInner) {
      headerInner.appendChild(mobileToggle);
      header.appendChild(mobileMenu);
    }

    document.querySelectorAll('a[target="_blank"]').forEach((link) => {
      link.setAttribute("rel", "noopener noreferrer");
    });

    function refreshProfile() {
      const user = getStoredUser();
      const username = user?.name || localStorage.getItem("username");
      const authButtons = document.getElementById("authButtons");
      const profileBox = document.getElementById("profileBox");
      const profileLetter = document.getElementById("profileLetter");
      const mobileAuth = mobileMenu.querySelector(".securevision-mobile-auth");

      if (username && authButtons && profileBox && profileLetter) {
        authButtons.style.display = "none";
        profileBox.classList.remove("hidden");
        profileBox.classList.add("flex");
        profileLetter.innerText = username.charAt(0).toUpperCase();
      }

      if (mobileAuth) {
        mobileAuth.innerHTML = username
          ? `<button type="button" class="securevision-mobile-menu-link securevision-mobile-logout">Logout</button>`
          : `
            <a href="/login" class="securevision-mobile-menu-link">Login</a>
            <a href="/signup" class="securevision-mobile-primary">Sign Up</a>
          `;
        mobileAuth.querySelector(".securevision-mobile-logout")?.addEventListener("click", () => {
          clearUser();
          window.location.reload();
        });
      }
    }

    async function handleFileChange() {
      const file = fileInput?.files?.[0];
      if (!file) return;

      if (!file.type.startsWith("image") && !file.type.startsWith("video")) {
        alert("Unsupported file type. Please upload an image or video.");
        if (fileInput) fileInput.value = "";
        return;
      }

      if (previewUrl) URL.revokeObjectURL(previewUrl);
      previewUrl = URL.createObjectURL(file);

      const uploadedImage = document.getElementById("uploadedImage");
      const uploadedVideo = document.getElementById("uploadedVideo");

      setDisplay("uploadContent", "none");

      if (file.type.startsWith("image")) {
        if (uploadedImage) uploadedImage.src = previewUrl;
        setHidden("uploadedImage", false);
        setHidden("uploadedVideo", true);
      } else {
        if (uploadedVideo) uploadedVideo.src = previewUrl;
        setHidden("uploadedVideo", false);
        setHidden("uploadedImage", true);
      }

      setDisplay("closePreview", "flex");
      setText("predictionText", "Analyzing...");
      setText("confidenceText", "...");
      setText("jsonContent", "{}");
      setText("reportPrediction", "");
      setUploadBusy(true);

      try {
        const result = await analyzeMedia(file);
        const confidence = Math.round(result.confidence * 100);
        const mediaType = file.type.startsWith("image") ? "Image" : "Video";
        const fileSize = `${(file.size / (1024 * 1024)).toFixed(2)} MB`;
        const format = file.name.split(".").pop().toUpperCase();
        const riskLevel = result.prediction === "Fake" ? "HIGH" : "LOW";
        const generatedTime = new Date().toLocaleString();
        const conclusion = result.prediction === "Real"
          ? "The uploaded media appears authentic with no major signs of AI-generated manipulation detected."
          : "The uploaded media is highly likely to contain manipulated or AI-generated content.";

        const jsonData = {
          prediction: result.prediction,
          confidence: `${confidence}%`,
          risk_level: riskLevel,
          media_type: mediaType,
          file_name: file.name,
          file_size: fileSize,
          frames_analyzed: result.frames_analyzed || undefined,
          analysis_time: "1.8 sec",
          generated_time: generatedTime,
          engine: "SecureVision AI",
          status: result.prediction === "Fake" ? "Manipulated Content Detected" : "Authentic Media",
        };

        setText("jsonContent", JSON.stringify(jsonData, null, 4));
        setText("reportPrediction", result.prediction);
        setText("reportConfidence", `${confidence}%`);
        setText("reportTime", "1.8 sec");
        setText("reportMediaType", mediaType);
        setText("reportFileName", file.name);
        setText("reportFileSize", fileSize);
        setText("reportFormat", format);
        setText("reportTimestamp", generatedTime);
        setText("reportRisk", riskLevel);
        setText("reportConclusion", conclusion);

        if (demoMode) {
          alert(result.prediction === "Real" ? "SECUREVISION verified as REAL" : "SECUREVISION detected FAKE content");
          demoMode = false;
          return;
        }

        setText("predictionText", result.prediction);
        setText("confidenceText", `${confidence}%`);

        if (result.prediction === "Real") {
          setText("realText", `${confidence}% REAL`);
          setText("fakeText", `${100 - confidence}% FAKE`);
          setWidth("realBar", `${confidence}%`);
          setWidth("fakeBar", `${100 - confidence}%`);
        } else {
          setText("fakeText", `${confidence}% FAKE`);
          setText("realText", `${100 - confidence}% REAL`);
          setWidth("fakeBar", `${confidence}%`);
          setWidth("realBar", `${100 - confidence}%`);
        }
      } catch (error) {
        console.error(error);
        setText("predictionText", "Analysis failed");
        setText("confidenceText", "0%");
        setText("realText", "0% REAL");
        setText("fakeText", "0% FAKE");
        setWidth("realBar", "0%");
        setWidth("fakeBar", "0%");
        setText("jsonContent", "{}");
        setText("reportPrediction", "");
        alert(error.message || "Backend connection error");
      } finally {
        setUploadBusy(false);
      }
    }

    window.showSimple = function showSimple() {
      setHidden("technicalReport", true);
      setHidden("jsonOutput", true);
    };

    window.showReport = function showReport() {
      const prediction = document.getElementById("reportPrediction")?.innerText || "";
      if (!prediction.trim()) {
        alert("Please upload and analyze media first.");
        return;
      }

      setHidden("technicalReport", false);
      setHidden("jsonOutput", true);
    };

    window.showJSON = function showJSON() {
      const jsonText = document.getElementById("jsonContent")?.innerText || "";
      if (jsonText.trim() === "{}" || jsonText.trim() === "") {
        alert("Please upload and analyze media first.");
        return;
      }

      setHidden("jsonOutput", false);
      setHidden("technicalReport", true);
    };

    window.closePreview = function closePreview(event) {
      event?.stopPropagation();
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      previewUrl = "";

      setHidden("uploadedImage", true);
      setHidden("uploadedVideo", true);
      setDisplay("uploadContent", "block");
      setDisplay("closePreview", "none");

      if (fileInput) fileInput.value = "";
      setUploadBusy(false);
      const uploadedImage = document.getElementById("uploadedImage");
      const uploadedVideo = document.getElementById("uploadedVideo");
      if (uploadedImage) uploadedImage.src = "";
      if (uploadedVideo) uploadedVideo.src = "";

      setText("confidenceText", "0%");
      setText("predictionText", "Waiting for upload...");
      setText("realText", "0% REAL");
      setText("fakeText", "0% FAKE");
      setWidth("realBar", "0%");
      setWidth("fakeBar", "0%");
      setText("jsonContent", "{}");
      setText("reportPrediction", "");
    };

    window.closeReport = function closeReport() {
      setHidden("technicalReport", true);
    };

    window.downloadReport = function downloadReport() {
      const prediction = document.getElementById("reportPrediction")?.innerText || "";
      if (!prediction.trim()) {
        alert("Please upload and analyze media first.");
        return;
      }

      const doc = new jsPDF();
      let y = 20;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.text("SECUREVISION", 20, y);
      y += 15;

      doc.setFontSize(18);
      doc.text("Deepfake Analysis Report", 20, y);
      y += 20;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);

      [
        `Analysis Result: ${prediction}`,
        `Confidence Score: ${document.getElementById("reportConfidence")?.innerText || ""}`,
        `Detection Time: ${document.getElementById("reportTime")?.innerText || ""}`,
        `Generated Time: ${document.getElementById("reportTimestamp")?.innerText || ""}`,
        `Media Type: ${document.getElementById("reportMediaType")?.innerText || ""}`,
        `Risk Level: ${document.getElementById("reportRisk")?.innerText || ""}`,
        `File Name: ${document.getElementById("reportFileName")?.innerText || ""}`,
        `File Size: ${document.getElementById("reportFileSize")?.innerText || ""}`,
        `Format: ${document.getElementById("reportFormat")?.innerText || ""}`,
      ].forEach((line) => {
        doc.text(line, 20, y);
        y += 10;
      });

      y += 5;
      doc.setFont("helvetica", "bold");
      doc.text("Final Conclusion", 20, y);
      y += 10;
      doc.setFont("helvetica", "normal");
      const conclusion = document.getElementById("reportConclusion")?.innerText || "";
      doc.text(doc.splitTextToSize(conclusion, 170), 20, y);
      doc.save("SecureVision_Report.pdf");
    };

    window.logoutUser = function logoutUser() {
      clearUser();
      window.location.reload();
    };

    const handleDemoClick = () => {
      demoMode = true;
      fileInput?.click();
    };

    fileInput?.addEventListener("change", handleFileChange);
    demoBtn?.addEventListener("click", handleDemoClick);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("active");
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(".scroll-reveal").forEach((element) => observer.observe(element));

    const onScroll = () => {
      if (!header) return;
      header.classList.toggle("shadow-md", window.scrollY > 20);
      header.classList.toggle("shadow-sm", window.scrollY <= 20);
    };

    const toggleMobileMenu = () => {
      const isOpen = mobileMenu.classList.toggle("is-open");
      mobileToggle.classList.toggle("is-open", isOpen);
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    };

    const closeMobileMenu = () => {
      mobileMenu.classList.remove("is-open");
      mobileToggle.classList.remove("is-open");
      mobileToggle.setAttribute("aria-expanded", "false");
    };

    window.addEventListener("scroll", onScroll);
    mobileToggle.addEventListener("click", toggleMobileMenu);
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });
    refreshProfile();

    return () => {
      fileInput?.removeEventListener("change", handleFileChange);
      demoBtn?.removeEventListener("click", handleDemoClick);
      window.removeEventListener("scroll", onScroll);
      mobileToggle.removeEventListener("click", toggleMobileMenu);
      observer.disconnect();
      mobileToggle.remove();
      mobileMenu.remove();
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      delete window.showSimple;
      delete window.showReport;
      delete window.showJSON;
      delete window.closePreview;
      delete window.closeReport;
      delete window.downloadReport;
      delete window.logoutUser;
    };
  }, []);

  return (
    <div
      className="font-body-md text-body-md selection:bg-primary/30"
      dangerouslySetInnerHTML={{ __html: legacyHtml.index }}
    />
  );
}
