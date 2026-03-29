"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelSecondBreedDungeon = void 0;
const BreedDungeon_1 = require("./BreedDungeon");
class ModelSecondBreedDungeon extends BreedDungeon_1.ModelBreedDungeon {
    static get Instance() {
        if (!this._instance) {
            this._instance = new this();
        }
        return this._instance;
    }
}
exports.ModelSecondBreedDungeon = ModelSecondBreedDungeon;
