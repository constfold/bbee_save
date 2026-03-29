"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ModelBattleBossRush = void 0;
const DataSave_1 = require("../../Core/DataSave");
const pbdef_1 = require("../../Gen/pbdef");
class ModelBattleBossRush extends DataSave_1.DataSaveCore.DataSaveWrapper {
    constructor() {
        let t = pbdef_1.STBattleBossRush.create();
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
exports.ModelBattleBossRush = ModelBattleBossRush;
//# sourceMappingURL=BattleBossRush.js.map
