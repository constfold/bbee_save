"use strict";

const fs = require("fs");
const path = require("path");
const {
    getSlotPaths,
    packArchive,
    readArchiveFromSave,
    sha256,
} = require("./util");

function firstDiffOffset(left, right) {
    const limit = Math.min(left.length, right.length);
    for (let i = 0; i < limit; i++) {
        if (left[i] !== right[i]) {
            return i;
        }
    }
    return left.length === right.length ? -1 : limit;
}

function test(slot) {
    const paths = getSlotPaths(slot);
    const cacheRoot = path.resolve(__dirname, "..", ".cache");
    fs.mkdirSync(cacheRoot, { recursive: true });
    const tempRoot = fs.mkdtempSync(path.join(cacheRoot, `test-slot${slot}-`));
    const tempJsonPath = path.join(tempRoot, `save.slot${slot}.json`);
    const tempPackedPath = path.join(tempRoot, `${slot}.modified`);
    const tempRoundtripJsonPath = path.join(tempRoot, `${slot}.roundtrip.json`);

    try {
        const unpacked = readArchiveFromSave(paths.realSavePath);
        fs.writeFileSync(tempJsonPath, JSON.stringify(unpacked.archive, null, 4));

        const archive = JSON.parse(fs.readFileSync(tempJsonPath, "utf8"));
        const packed = packArchive(archive);
        fs.writeFileSync(tempPackedPath, packed.packed);

        const repacked = readArchiveFromSave(tempPackedPath);
        fs.writeFileSync(tempRoundtripJsonPath, JSON.stringify(repacked.archive, null, 4));

        return {
            slot,
            binarySame: unpacked.compressed.equals(packed.packed),
            decodedSame: unpacked.decoded.equals(repacked.decoded),
            jsonSame: fs.readFileSync(tempJsonPath, "utf8") === fs.readFileSync(tempRoundtripJsonPath, "utf8"),
            originalLength: unpacked.compressed.length,
            packedLength: packed.packed.length,
            originalSha256: sha256(unpacked.compressed),
            packedSha256: sha256(packed.packed),
            firstBinaryDiff: firstDiffOffset(unpacked.compressed, packed.packed),
            firstDecodedDiff: firstDiffOffset(unpacked.decoded, repacked.decoded),
            roundtripJsonPath: null,
        };
    }
    finally {
        fs.rmSync(tempRoot, { recursive: true, force: true });
        if (fs.existsSync(cacheRoot) && fs.readdirSync(cacheRoot).length === 0) {
            fs.rmSync(cacheRoot, { recursive: true, force: true });
        }
    }
}

module.exports = test;
