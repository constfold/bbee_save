"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelDeadCell = void 0;
const DataSave_1 = require("../../Core/DataSave");
const pbdef_1 = require("../../Gen/pbdef");
class ModelDeadCell extends DataSave_1.DataSaveCore.DataSaveWrapper {
    constructor() {
        let t = pbdef_1.STBattleDeadCell.create();
        super();
        super.init(t);
    }
    static get Instance() {
        if (!this._instance) {
            this._instance = new this();
        }
        return this._instance;
    }
    Initialize(saveId) {
        super.Initialize(saveId);
        this.data.playerId = saveId;
    }
}
exports.ModelDeadCell = ModelDeadCell;
//# sourceMappingURL=DeadCell.js.map
