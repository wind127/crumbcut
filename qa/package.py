"""Bundle the two built games and the source kit. Run npm run build first."""
import argparse
import hashlib
import io
import json
from pathlib import Path
import re
import zipfile

ROOT = Path(__file__).resolve().parents[1]
VERSION = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))["version"]
if not re.fullmatch(r"[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z.-]+)?", VERSION):
    raise ValueError("Expected a numeric release version with an optional prerelease suffix.")
WEB = "CrumbCut-Web.zip"
TAP = "CrumbCut-TapTap-Test.zip"
KIT = f"CrumbCut-{VERSION}.zip"
# Include only the files meant for players, reviewers and developers.
KIT_FILES = (
    ".gitignore", ".gitattributes", "CHANGELOG.md",
    "README.md", "README.zh-CN.md", "LICENSE", "build.cjs", "package.json", "package-lock.json",
    "dist/index.html",
    "src/index.html", "src/game.js", "src/cats.js", "src/foods.js", "src/art.js",
    "qa/package.py", "qa/verify.cjs", "qa/duel.cjs",
    "qa/covers.cjs", "qa/trailer.cjs", "qa/invite.cjs", "qa/qr.json",
    "tap/build.cjs", "tap/reward.js", "tap/verify.cjs", "tap/联调说明.md",
    "press/首发手册.md", "press/分你一半-竖屏实机.mp4", "press/扫码挑战-CC2601.png",
    "press/战绩卡-CC2601.png", "press/首盘-手机.png",
    "press/实机1-曲奇.png", "press/实机2-分食.png", "press/实机3-披萨.png",
    "press/covers/CrumbCut-en-1920x1080.jpg", "press/covers/CrumbCut-en-630x500.jpg",
    "press/covers/CrumbCut-en-800x1200.jpg", "press/covers/CrumbCut-en-800x800.jpg",
    "press/covers/CrumbCut-zh-1440x1440.jpg", "press/covers/CrumbCut-zh-1920x1080.jpg",
)


def archive(files):
    """Use fixed entry metadata independent of the host OS and file timestamps."""
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer, "w") as bundle:
        for name, data in sorted(files.items()):
            entry = zipfile.ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            bundle.writestr(entry, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=7)
    with zipfile.ZipFile(buffer) as bundle:
        if bundle.namelist() != sorted(files):
            raise ValueError("Unexpected ZIP contents")
        for name, data in files.items():
            if bundle.read(name) != data:
                raise ValueError(f"ZIP entry verification failed: {name}")
    return buffer.getvalue()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    output = parser.add_mutually_exclusive_group()
    output.add_argument("--out", "--output", "--out-dir", type=Path, help="Destination directory")
    output.add_argument("directory", type=Path, nargs="?", help="Destination directory")
    args = parser.parse_args()
    dest = (args.out or args.directory or ROOT / "release" / f"v{VERSION}").resolve()
    if not (ROOT / "dist/index.html").is_file() or not (ROOT / "tap/test/index.html").is_file():
        parser.error("Missing build output. Run npm run build first.")
    files = {name: (ROOT / name).read_bytes() for name in KIT_FILES}
    web = files["dist/index.html"]
    tap = (ROOT / "tap/test/index.html").read_bytes()
    bridge = b"createRewardedVideoAd"
    if bridge in web or bridge not in tap:
        parser.error("Expected a standalone web game and a separate TapTap test build.")
    products = {
        WEB: archive({"index.html": web}),
        TAP: archive({"index.html": tap}),
    }
    products[KIT] = archive({**files, **products})
    products["SHA256SUMS.txt"] = "".join(
        f"{hashlib.sha256(data).hexdigest()}  {name}\n"
        for name, data in sorted(products.items())
    ).encode("ascii")
    # Preflight all outputs before writing anything. Identical repeats are a no-op.
    pending = []
    for name, data in products.items():
        target = dest / name
        if target.is_symlink() or (target.exists() and
                                   (not target.is_file() or target.read_bytes() != data)):
            parser.error(f"Refusing to overwrite {target}. Choose another directory with --out.")
        if not target.exists():
            pending.append(name)
    dest.mkdir(exist_ok=True, parents=True)
    for name in pending:
        with (dest / name).open("xb") as f:
            f.write(products[name])
    for name, data in products.items():
        print(hashlib.sha256(data).hexdigest(), dest / name)


if __name__ == "__main__":
    main()
