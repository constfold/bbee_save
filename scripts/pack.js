"use strict";

const fs = require("fs");
const { getSlotPaths, packArchive, sha256 } = require("./util");

function pack(slot) {
    const paths = getSlotPaths(slot);
    const archive = JSON.parse(fs.readFileSync(paths.jsonPath, "utf8"));
    const result = packArchive(archive);
    fs.writeFileSync(paths.realSavePath, result.packed);
    return {
        slot,
        jsonPath: paths.jsonPath,
        targetPath: paths.realSavePath,
        packedLength: result.packed.length,
        packedSha256: sha256(result.packed),
    };
}

module.exports = pack;
