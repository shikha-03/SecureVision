const fs = require("fs");
const path = require("path");

const sourceDir = "C:/tmp/securevision-old-frontend";
const outputFile = "C:/Users/shikh/SecureVision/frontend/src/lib/legacyHtml.js";
const pages = ["index", "about", "ethics", "privacy", "login", "signup"];

function readBody(page) {
  const filePath = path.join(sourceDir, `${page}.html`);
  let html = fs.readFileSync(filePath, "utf8");

  html = html.replace(/^```html\s*/i, "").replace(/```\s*$/i, "");

  const match = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  let body = match ? match[1] : html;

  body = body.replace(/<script\b[\s\S]*?<\/script>/gi, "");
  body = body
    .replace(/href="index\.html"/g, 'href="/"')
    .replace(/href="login\.html"/g, 'href="/login"')
    .replace(/href="signup\.html"/g, 'href="/signup"')
    .replace(/href="about\.html"/g, 'href="/about"')
    .replace(/href="ethics\.html"/g, 'href="/ethics"')
    .replace(/href="privacy\.html"/g, 'href="/privacy"');

  body = body.replace(
    /src="(img1\.jpeg|img4\.jpg|img22\.jpg|log\.jpeg|screen\.png)"/g,
    'src="/$1"'
  );

  body = body.replace(
    'class="font-display-lg text-display-lg md:text-display-lg text-headline-lg-mobile leading-tight mb-8 text-on-surface"',
    'class="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.08] mb-8 text-on-surface tracking-normal"'
  );

  body = body
    .replace(
      'class="font-headline-lg text-headline-lg mb-4 text-on-surface">Instant Forensic Analysis',
      'class="font-headline-lg text-4xl md:text-[38px] font-extrabold mb-4 text-on-surface">Instant Forensic Analysis'
    )
    .replace(
      'class="font-headline-lg text-display-lg text-center mb-4 text-on-surface">Advanced Forensic Features',
      'class="font-headline-lg text-[52px] font-extrabold text-center mb-4 text-on-surface">Advanced Forensic Features'
    )
    .replace(
      'class="font-headline-lg text-display-lg text-center mb-16 text-on-surface">Three Steps to Truth',
      'class="font-headline-lg text-[52px] font-extrabold text-center mb-16 text-on-surface">Three Steps to Truth'
    )
    .replace(
      'class="font-headline-lg text-headline-lg mb-6 text-on-surface">Advanced Media Authenticity Verification',
      'class="font-headline-lg text-4xl font-extrabold mb-6 text-on-surface">Advanced Media Authenticity Verification'
    )
    .replace(
      'class="font-headline-lg text-headline-lg mb-6 text-on-surface">Protecting Digital Identity & Media Ownership',
      'class="font-headline-lg text-4xl font-extrabold mb-6 text-on-surface">Protecting Digital Identity & Media Ownership'
    )
    .replace(
      'class="font-headline-lg text-display-lg mb-4 text-on-surface">Built on Cutting-Edge Science',
      'class="font-headline-lg text-[52px] font-extrabold mb-4 text-on-surface">Built on Cutting-Edge Science'
    );

  return body;
}

const output = [
  "export const legacyHtml = {",
  ...pages.map((page) => `  ${page}: ${JSON.stringify(readBody(page))},`),
  "};",
  "",
].join("\n");

fs.writeFileSync(outputFile, output);
