"use strict";

const unpack = require("./scripts/unpack");
const pack = require("./scripts/pack");
const test = require("./scripts/test");

function printUsage() {
    console.log("Usage:");
    console.log("  node main.js unpack <slot>");
    console.log("  node main.js pack <slot>");
    console.log("  node main.js test <slot>");
    console.log("Examples:");
    console.log("  npm run unpack -- 2");
    console.log("  npm run pack -- 2");
    console.log("  npm run test -- 2");
}

function runCli(argv) {
    const command = argv[2];
    if (!command || command === "--help" || command === "-h") {
        printUsage();
        return 0;
    }

    const slot = Number(argv[3]);
    if (!Number.isInteger(slot) || slot <= 0) {
        throw new Error(`Invalid slot: ${argv[3]}`);
    }

    switch (command) {
        case "unpack":
            console.log(JSON.stringify(unpack(slot), null, 2));
            return 0;
        case "pack":
            console.log(JSON.stringify(pack(slot), null, 2));
            return 0;
        case "test":
            const result = test(slot);
            console.log(JSON.stringify(result, null, 2));
            return result.binarySame ? 0 : 1;
        default:
            console.error(`Unknown command: ${command}. Try 'npm run --help'.`);
            return 1;
    }
}

if (require.main === module) {
    try {
        process.exitCode = runCli(process.argv);
    }
    catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}

module.exports = {
    runCli,
};
