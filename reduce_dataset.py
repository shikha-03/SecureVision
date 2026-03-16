import os
import random
import shutil

# =========================
# SETTINGS
# =========================
SOURCE_DIR = "Dataset"       # Make sure this matches your folder name exactly
TARGET_DIR = "dataset_small"

TRAIN_LIMIT = 30000      # per class
VAL_LIMIT = 5000         # per class
TEST_LIMIT = 5000        # per class
# =========================


def copy_limited_images(src_folder, dst_folder, limit):
    if not os.path.exists(src_folder):
        print(f"❌ Source folder not found: {src_folder}")
        return

    os.makedirs(dst_folder, exist_ok=True)

    images = os.listdir(src_folder)
    random.shuffle(images)

    selected = images[:limit]

    for img in selected:
        src_path = os.path.join(src_folder, img)
        dst_path = os.path.join(dst_folder, img)

        if os.path.isfile(src_path):
            shutil.copy(src_path, dst_path)


def process_split(split_name, limit):
    for class_name in ["real", "fake"]:
        src = os.path.join(SOURCE_DIR, split_name, class_name)
        dst = os.path.join(TARGET_DIR, split_name, class_name)

        print(f"Copying {limit} images from {src}...")
        copy_limited_images(src, dst, limit)


def main():
    print("Reducing dataset...")

    os.makedirs(TARGET_DIR, exist_ok=True)

    process_split("Train", TRAIN_LIMIT)
    process_split("Validation", VAL_LIMIT)
    process_split("Test", TEST_LIMIT)

    print("✅ Done! Smaller dataset created at:", TARGET_DIR)


if __name__ == "__main__":
    main()