"use strict";

const fs = require("fs");
const { getSlotPaths, readArchiveFromSave } = require("./util");

function unpack(slot) {
    const paths = getSlotPaths(slot);
    const result = readArchiveFromSave(paths.realSavePath);
    fs.writeFileSync(paths.jsonPath, JSON.stringify(result.archive, null, 4));
    return {
        slot,
        jsonPath: paths.jsonPath,
        source: paths.realSavePath,
        compressedLength: result.compressed.length,
        decodedLength: result.decoded.length,
        messages: result.archive.messages.length,
    };
}

module.exports = unpack;
