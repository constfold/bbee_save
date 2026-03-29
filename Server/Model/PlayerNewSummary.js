"use strict";
(Object.defineProperty(exports, "__esModule", { value: !0 }),
    (exports.ModelPlayerNewSummary = void 0));
const DataSave_1 = require("../../Core/DataSave"),
    pbdef_1 = require("../../Gen/pbdef"),
    Player_1 = require("./Player");
class ModelPlayerNewSummary extends DataSave_1.DataSaveCore.DataSaveWrapper {
    constructor() {
        var e = pbdef_1.STPlayerNewSummary.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    CheckDuration() {
        var e = Player_1.ModelPlayer.Instance.GetGameTotalDuration();
        e > (this.data.duration ?? 0) && (this.data.duration = e);
    }
    CheckSaveTimes() {
        var e = Player_1.ModelPlayer.Instance.GetGameSavedTimes();
        e > (this.data.saveTimes ?? 0) && (this.data.saveTimes = e);
    }
    GetGameTotalDuration() {
        return (this.CheckDuration(), this.data.duration ?? 0);
    }
    UpdateGameTotalDuration(e) {
        (this.CheckDuration(), (this.data.duration = e));
    }
    GetGameSavedTimes() {
        return (this.CheckSaveTimes(), this.data.saveTimes);
    }
    UpdateGameSavedTimes() {
        (this.CheckSaveTimes(), this.data.saveTimes++);
    }
}
exports.ModelPlayerNewSummary = ModelPlayerNewSummary;
