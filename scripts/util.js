"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const config = require("../config");
const lz4 = require("../vendor/lz4");
const { DataSave } = require("../Gen/pbdef");
const { PBDecode, PBEncode } = require("../Core/ProtobufTools");
const { ServerModel } = require("../Server/Model/ModelManager");

function normalizeConfigPath(rawPath) {
    const resolvedPath = rawPath.replace(/%([^%]+)%/g, (_, name) => process.env[name] || `%${name}%`);
    return path.resolve(__dirname, "..", resolvedPath);
}

function getSlotPaths(slot) {
    const savePath = normalizeConfigPath(config.saveRoot)
    const outPath = normalizeConfigPath(config.outputDir)
    fs.mkdirSync(outPath, { recursive: true });
    return {
        slot,
        realSavePath: path.join(savePath, String(slot)),
        jsonPath: path.join(outPath, `save.slot${slot}.json`),
    };
}

function readArchiveFromSave(inputPath) {
    const compressed = fs.readFileSync(inputPath);
    const decoded = lz4.decompressFrame(compressed);
    const ds = PBDecode(DataSave, decoded);
    const archive = ServerModel.Deserialize(ds);
    return { compressed, decoded, archive };
}

function packArchive(archive) {
    const ds = ServerModel.Serialize(archive);
    const encoded = Buffer.from(PBEncode(ds));
    const packed = Buffer.from(lz4.compressFrame(encoded));
    return { encoded, packed };
}

function sha256(buffer) {
    return crypto.createHash("sha256").update(buffer).digest("hex");
}

module.exports = {
    getSlotPaths,
    packArchive,
    readArchiveFromSave,
    sha256,
};
