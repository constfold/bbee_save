"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 },
    exports.ModelBreedDungeonPreparePhases = void 0);
const DataSave_1 = require("../../Core/DataSave"),
    pbdef_1 = require("../../Gen/pbdef");
class ModelBreedDungeonPreparePhases
    extends DataSave_1.DataSaveCore.DataSaveWrapper {
    constructor() {
        var e = pbdef_1.STPreparePhases.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    Clear() {
        this.data = new pbdef_1.STPreparePhases();
    }
}
exports.ModelBreedDungeonPreparePhases = ModelBreedDungeonPreparePhases;
