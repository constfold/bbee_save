"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decompressFrame = exports.compressFrame = exports.getDefaultDllPath = void 0;
const fs = require("fs");
const path = require("path");
const koffi = require("koffi");
let cachedDll = null;
let cachedApi = null;
function getDefaultDllPath() {
    return path.join(__dirname, "lz4.dll");
}
exports.getDefaultDllPath = getDefaultDllPath;
function getApi(dllPath) {
    if (cachedDll === dllPath && cachedApi) {
        return cachedApi;
    }
    if (!fs.existsSync(dllPath)) {
        throw new Error(`lz4.dll not found: ${dllPath}`);
    }
    const lib = koffi.load(dllPath);
    const Dctx = koffi.opaque("LZ4F_dctx");
    const PrefType = koffi.struct("LZ4FPreferencesCompat", {
        unused1: koffi.array("int", 4),
        contentSize: "uint64",
        unused2: koffi.array("uint32", 2),
        compressionLevel: "int",
        unused3: koffi.array("uint32", 5),
    });
    cachedDll = dllPath;
    cachedApi = {
        compress: lib.func("size_t LZ4F_compressFrame(void *dstBuffer, size_t dstCapacity, const void *srcBuffer, size_t srcSize, const LZ4FPreferencesCompat *preferencesPtr)"),
        createDecompressionContext: lib.func("size_t LZ4F_createDecompressionContext(_Out_ LZ4F_dctx **dctxPtr, uint version)"),
        freeDecompressionContext: lib.func("size_t LZ4F_freeDecompressionContext(LZ4F_dctx *dctx)"),
        decompress: lib.func("size_t LZ4F_decompress(LZ4F_dctx *dctx, void *dstBuffer, _Inout_ size_t *dstSizePtr, const void *srcBuffer, _Inout_ size_t *srcSizePtr, void *optionsPtr)"),
        isError: lib.func("uint LZ4F_isError(size_t code)"),
        getErrorName: lib.func("str LZ4F_getErrorName(size_t code)"),
    };
    return cachedApi;
}
function assertOk(api, code) {
    if (api.isError(code)) {
        throw new Error(api.getErrorName(code));
    }
}
function compressFrame(input, dllPath = getDefaultDllPath()) {
    const api = getApi(dllPath);
    const src = Buffer.isBuffer(input) ? input : Buffer.from(input);
    const dst = Buffer.allocUnsafe(src.length * 2 + 1024);
    const preferences = {
        unused1: [0, 0, 0, 0],
        contentSize: BigInt(src.length),
        unused2: [0, 0],
        compressionLevel: 0,
        unused3: [0, 0, 0, 0, 0],
    };
    const written = Number(api.compress(dst, dst.length, src, src.length, preferences));
    if (!(written > 0 && written < dst.length)) {
        throw new Error(`LZ4F_compressFrame failed: ${written}`);
    }
    return dst.subarray(0, written);
}
exports.compressFrame = compressFrame;
function decompressFrame(input, dllPath = getDefaultDllPath()) {
    const api = getApi(dllPath);
    const src = Buffer.isBuffer(input) ? input : Buffer.from(input);
    const dctx = [null];
    let code = api.createDecompressionContext(dctx, 100);
    assertOk(api, code);
    try {
        let srcPos = 0;
        let hint = 1;
        const chunks = [];
        while (hint !== 0 && srcPos < src.length) {
            const dst = Buffer.allocUnsafe(64 * 1024);
            const dstSize = [BigInt(dst.length)];
            const srcSize = [BigInt(src.length - srcPos)];
            code = api.decompress(dctx[0], dst, dstSize, src.subarray(srcPos), srcSize, null);
            assertOk(api, code);
            chunks.push(dst.subarray(0, Number(dstSize[0])));
            srcPos += Number(srcSize[0]);
            hint = Number(code);
        }
        return Buffer.concat(chunks);
    }
    finally {
        code = api.freeDecompressionContext(dctx[0]);
        assertOk(api, code);
    }
}
exports.decompressFrame = decompressFrame;
