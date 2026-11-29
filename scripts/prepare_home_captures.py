"""Export the homepage's publication-safe WebP crops from the archived PNGs."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageOps


ROOT = Path(__file__).resolve().parents[1]
ORIGINALS = ROOT / "docs" / "project-captures"
PUBLIC = ROOT / "public" / "projects"


def load(name):
    with Image.open(ORIGINALS / f"{name}.png") as image:
        return image.convert("RGB")


def export(image, name, crop, *, width=None, quality=88):
    output = image.crop(crop)
    if width:
        height = round(output.height * width / output.width)
        output = output.resize((width, height), Image.Resampling.LANCZOS)
    path = (PUBLIC / name).with_suffix(".webp")
    path.parent.mkdir(parents=True, exist_ok=True)
    output.save(path, "WEBP", quality=quality, method=6)
    print(f"{path.relative_to(ROOT)} {output.width}×{output.height} {path.stat().st_size:,} bytes")


def export_thumbnail(source, name, crop):
    preview = ImageOps.fit(load(source).crop(crop), (400, 225), Image.Resampling.LANCZOS)
    export(preview, name, (0, 0, 400, 225), quality=85)


def main():
    interview = load("elan-verbal-round")
    # Remove the entire profile row, including the avatar, name and status.
    ImageDraw.Draw(interview).rectangle((1, 67, 382, 150), fill=interview.getpixel((350, 90)))
    export(interview, "elan/interview", (14, 3, 1444, 674))
    export(interview, "elan/interview-mobile", (662, 146, 1262, 626))
    export(load("elan-analytics"), "elan/progress", (319, 121, 1080, 541))

    groundwork = load("groundwork-landing")
    export(groundwork, "groundwork/demo", (147, 89, 1369, 659))
    export(groundwork, "groundwork/demo-mobile", (162, 156, 754, 649))

    # The graph crop excludes the list of account groups and associated figures.
    export_thumbnail("fraud-flagged-rings", "fraud/flagged-rings", (256, 246, 920, 680))
    export(load("fraud-flagged-rings"), "fraud/ring-graph", (232, 228, 952, 708))
    # Use the library controls and media artwork above the user/channel labels.
    export_thumbnail("video-streaming-home", "video-streaming/home", (572, 47, 1010, 291))
    library = load("video-streaming-home")
    export(library, "video-streaming/library", (248, 50, 1512, 290))
    export(library, "video-streaming/library-mobile", (248, 50, 888, 290))
    with Image.open(ROOT / "public" / "yt2.webp") as sign_in:
        export(sign_in, "video-streaming/sign-in", (640, 155, 1134, 570))
    export_thumbnail("sitecare-landing", "sitecare/landing", (202, 154, 722, 490))
    sample_report = load("sitecare-sample-report")
    export(sample_report, "sitecare/sample-report", (145, 121, 951, 741))
    export(sample_report, "sitecare/sample-report-mobile", (156, 565, 600, 740))
    export(load("vaultbank-sign-in"), "vaultbank/sign-in", (235, 90, 815, 710))
    export_thumbnail("vaultbank-sign-in", "vaultbank/thumbnail", (299, 124, 751, 378))
    export_thumbnail("saffron-and-sage-hero", "saffron-and-sage/hero", (94, 201, 1462, 704))
    saffron_hero = load("saffron-and-sage-hero")
    export(saffron_hero, "saffron-and-sage/homepage", (90, 193, 1482, 630))
    export(saffron_hero, "saffron-and-sage/homepage-mobile", (836, 303, 1420, 706))
    export(load("saffron-and-sage-menu"), "saffron-and-sage/menu", (535, 0, 1210, 477))
    # Exclude the workspace HUD, including the navigation overlays and role label.
    export(load("workspace-render"), "workspace/room", (204, 89, 1324, 925), width=960, quality=85)
    export(load("workspace-chapter-desktop"), "workspace/chapter", (0, 0, 1920, 1200), width=1440)
    export(load("workspace-chapter-mobile"), "workspace/chapter-mobile", (0, 0, 480, 680))


if __name__ == "__main__":
    main()
