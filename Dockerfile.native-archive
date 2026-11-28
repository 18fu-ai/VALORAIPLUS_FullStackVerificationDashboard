# syntax=docker/dockerfile:1.7
# Valor Ai+ · That's Edutainment · Author: Donny Gillson SGAU
# PREPARATION ONLY: authenticated archive bytes, NOT an authenticated release seal.
# EXPLICITLY UNSEALED SOURCE BUILD; no release private key or fabricated seal.
FROM python:3.12-slim-bookworm AS builder
ENV DEBIAN_FRONTEND=noninteractive PYTHONDONTWRITEBYTECODE=1
WORKDIR /build
# Repository-root ZIP is the ONLY source input. Never fetch a blob URL at build time.
COPY valor-genuine-native-render-preparation.zip /tmp/native-preparation.zip
# The pin and limits are literals, never configurable by ARG, ENV or a secret.
RUN python - <<'PY'
import hashlib
import json
from pathlib import Path
import re
import stat
import zipfile

EXPECTED_SHA256 = "cbfc466e1b5d14c53375ca4955a235399bb585ace7d3ea3311a8fb5b45650a73"
EXPECTED_SOURCE_FILES = 104
MAX_ARCHIVE_BYTES = 16 * 1024 * 1024
MAX_TOTAL_BYTES = 16 * 1024 * 1024
MAX_MEMBER_BYTES = 4 * 1024 * 1024
MAX_ENTRIES = 512
MAX_PATH_BYTES = 240
MAX_PATH_DEPTH = 16
MANIFEST_NAME = "DELIVERY_SHA256.json"
MANIFEST_SCHEMA = "valor.native.render.delivery-checksums.v1"


def require(condition, reason):
    if not condition:
        raise ValueError("NATIVE_ARCHIVE_REJECTED: " + reason)


def sha256_file(path):
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for block in iter(lambda: stream.read(65536), b""):
            digest.update(block)
    return digest.hexdigest()


def unique_json_object(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, "duplicate JSON key")
        result[key] = value
    return result


def member_path(info):
    name = info.orig_filename
    require(name == info.filename and "\x00" not in name, "NUL or truncated member name")
    require(bool(name) and len(name.encode("utf-8")) <= MAX_PATH_BYTES, "member path length")
    require(not name.startswith("/") and "\\" not in name, "absolute or backslash member path")
    canonical = name[:-1] if name.endswith("/") else name
    parts = canonical.split("/")
    require(len(parts) <= MAX_PATH_DEPTH, "member path depth")
    require(all(part not in ("", ".", "..") and re.fullmatch(r"[A-Za-z0-9_.-]+", part)
                for part in parts), "traversal or nonportable member path")
    kind = stat.S_IFMT(info.external_attr >> 16)
    require(kind != stat.S_IFLNK, "symlink member")
    require(kind in (0, stat.S_IFREG, stat.S_IFDIR), "nonregular member")
    require(kind != stat.S_IFDIR or info.is_dir(), "directory type/name mismatch")
    require(kind != stat.S_IFREG or not info.is_dir(), "regular type/name mismatch")
    require(not (info.external_attr & 0x10) or info.is_dir(), "DOS directory type/name mismatch")
    require(not (info.flag_bits & 1), "encrypted member")
    require(info.compress_type in (zipfile.ZIP_STORED, zipfile.ZIP_DEFLATED), "unsupported compression")
    require(0 <= info.file_size <= MAX_MEMBER_BYTES, "member uncompressed size")
    require(not info.is_dir() or info.file_size == 0, "nonempty directory member")
    return canonical


def read_member(archive, info):
    chunks = []
    size = 0
    with archive.open(info, "r") as stream:
        while True:
            block = stream.read(65536)
            if not block:
                break
            size += len(block)
            require(size <= MAX_MEMBER_BYTES and size <= info.file_size, "expanded member bound")
            chunks.append(block)
    require(size == info.file_size, "member size mismatch")
    return b"".join(chunks)


def extract_source(archive_path, destination):
    # Hash authentication MUST precede ZIP parsing, manifest reads or destination writes.
    require(archive_path.is_file() and not archive_path.is_symlink(), "archive file required")
    require(archive_path.stat().st_size <= MAX_ARCHIVE_BYTES, "archive compressed size")
    require(sha256_file(archive_path) == EXPECTED_SHA256, "SHA256 mismatch")
    require(not destination.is_symlink(), "destination symlink")
    require(not destination.exists() or (destination.is_dir() and not any(destination.iterdir())),
            "destination must be empty")
    with zipfile.ZipFile(archive_path, "r") as archive:
        infos = archive.infolist()
        require(0 < len(infos) <= MAX_ENTRIES, "entry count")
        entries = {}
        total = 0
        for info in infos:
            name = member_path(info)
            require(name not in entries, "duplicate ZIP entry")
            entries[name] = info
            total += info.file_size
            require(total <= MAX_TOTAL_BYTES, "total uncompressed size")
        # Reject file/directory ancestor collisions, including ignored namespaces.
        for name in entries:
            parts = name.split("/")
            for depth in range(1, len(parts)):
                ancestor = entries.get("/".join(parts[:depth]))
                require(ancestor is None or ancestor.is_dir(), "file/directory collision")
        require(MANIFEST_NAME in entries and not entries[MANIFEST_NAME].is_dir(), "delivery manifest missing")
        manifest = json.loads(read_member(archive, entries[MANIFEST_NAME]), object_pairs_hook=unique_json_object)
        require(isinstance(manifest, dict) and manifest.get("schema") == MANIFEST_SCHEMA,
                "delivery manifest schema")
        require(type(manifest.get("source_files")) is int and manifest["source_files"] == EXPECTED_SOURCE_FILES,
                "delivery source count")
        records = manifest.get("files")
        require(isinstance(records, dict), "delivery file records")
        selected = {name: info for name, info in entries.items()
                    if name.startswith("source/") and not info.is_dir()}
        recorded = {name: record for name, record in records.items() if name.startswith("source/")}
        require(len(selected) == EXPECTED_SOURCE_FILES and selected.keys() == recorded.keys(),
                "exact source manifest membership")
        # Authenticate every selected file in bounded memory BEFORE writing anything.
        contents = {}
        for name, info in selected.items():
            record = recorded[name]
            require(isinstance(record, dict) and type(record.get("bytes")) is int
                    and record["bytes"] == info.file_size, "delivery member size")
            require(isinstance(record.get("sha256"), str)
                    and re.fullmatch(r"[0-9a-f]{64}", record["sha256"]), "delivery hash syntax")
            data = read_member(archive, info)
            require(hashlib.sha256(data).hexdigest() == record["sha256"], "delivery member SHA256 mismatch")
            contents[name[len("source/"):]] = data
        # No extract()/extractall(): write ONLY source members, with source/ stripped.
        # ZIP files are recorded mode 0600; normalize to root-owned readable code.
        destination.mkdir(mode=0o755, parents=True, exist_ok=True)
        for relative, data in contents.items():
            target = destination.joinpath(*relative.split("/"))
            target.parent.mkdir(mode=0o755, parents=True, exist_ok=True)
            with target.open("xb") as stream:
                stream.write(data)
            target.chmod(0o644)
        written = {path.relative_to(destination).as_posix(): path
                   for path in destination.rglob("*") if path.is_file()}
        require(written.keys() == contents.keys(), "final extracted membership")
        for relative, path in written.items():
            record = recorded["source/" + relative]
            require(path.stat().st_size == record["bytes"]
                    and sha256_file(path) == record["sha256"], "final extracted manifest mismatch")
    print(f"VERIFIED_NATIVE_SOURCE_FILES={len(written)} ARCHIVE_SHA256={EXPECTED_SHA256}")


if __name__ == "__main__":
    archive_path = Path("/tmp/native-preparation.zip")
    extract_source(archive_path, Path("/build"))
    archive_path.unlink()
PY
# Only verified source is materialized. Evidence/references never become build inputs.
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential gfortran gnucobol \
    && rm -rf /var/lib/apt/lists/*
RUN python -m venv /opt/venv && /opt/venv/bin/pip install --no-cache-dir -r requirements.lock
# Portable CPU build. Deliberately do NOT run make all/seal/make_runtime_release.
RUN make build NATIVE=0 PYTHON=/opt/venv/bin/python \
    && ./valor_omni_backend --self-test \
    && mkdir -p /release/build \
    && for package in api backend core crypto engine gateway runtime security scripts; do \
         mkdir -p /release/$package; cp $package/*.py /release/$package/; done \
    && cp program.jntk valor_omni_backend /release/ \
    && cp build/libvalormath.so build/libvalorcore.so build/valor_ledger_exec /release/build/ \
    && /opt/venv/bin/pip uninstall -y pytest pluggy iniconfig Pygments PyYAML \
    && rm -rf /opt/venv/lib/python3.12/site-packages/pip* /opt/venv/bin/pip*

FROM python:3.12-slim-bookworm AS runtime
LABEL org.valor.release-admission="UNSEALED_SOURCE_BUILD_NOT_AUTHENTICATED_RELEASE"
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 \
    PATH=/opt/venv/bin:$PATH VALOR_NATIVE_DATA=/data/native \
    VALOR_NATIVE_RELEASE_MODE=unsealed
RUN apt-get update && apt-get install -y --no-install-recommends \
    libgfortran5 libstdc++6 libcob4 redis-server ca-certificates \
    && rm -rf /var/lib/apt/lists/* /usr/local/lib/python3.12/site-packages/pip* /usr/local/bin/pip* \
    && groupadd -g 5150 valor \
    && useradd -u 5150 -g valor -s /usr/sbin/nologin -M valor \
    && mkdir /data
COPY --from=builder /opt/venv /opt/venv
# Default COPY owner is root; unprivileged runtime cannot rewrite code or libraries.
# Python modules are deliberately readable. No C/C++/Fortran/COBOL source or loader.
COPY --from=builder /release /opt/valor
WORKDIR /opt/valor
# Root entrypoint prepares ONLY /data/native then execs after UID/GID drop.
# No internal ports are published; Render selects the bridge listener via PORT.
HEALTHCHECK --interval=15s --timeout=4s --start-period=90s --retries=3 \
    CMD ["/opt/venv/bin/python", "-c", "import os,urllib.request; os.setgroups([]) if os.geteuid()==0 else None; os.setgid(5150) if os.geteuid()==0 else None; os.setuid(5150) if os.geteuid()==0 else None; urllib.request.build_opener(urllib.request.ProxyHandler({})).open('http://127.0.0.1:'+os.environ['PORT']+'/ready',timeout=3).close()"]
ENTRYPOINT ["/opt/venv/bin/python", "-m", "runtime.render_entrypoint"]
