"use strict";
(Object.defineProperty(exports, "__esModule", { value: !0 }),
    (exports.ModelPlayerNewFesActorPack = void 0));
const DataSave_1 = require("../../Core/DataSave"),
    pbdef_1 = require("../../Gen/pbdef"),
    Util_1 = require("../../Core/Util");
class ModelPlayerNewFesActorPack
    extends DataSave_1.DataSaveCore.DataSaveWrapper
{
    constructor() {
        var e = pbdef_1.STPlayerNewFesActorPack.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    BuildFesActorPack(e) {
        ((e = e || new pbdef_1.STFesActorPack()),
            (this.data.fesActorPack = Util_1.U.DeepCopy(e)));
    }
    get fesActorPack() {
        return (
            this.data.fesActorPack ||
                (this.data.fesActorPack = new pbdef_1.STFesActorPack()),
            this.data.fesActorPack
        );
    }
    CustomInherit(e, t) {
        var a = t?.fesActorPack?.dict;
        if (a)
            for (var r in a) {
                r = a[r];
                0 < r.battleChallengeFinishCount && (r.battleChallengeFinishCount = 0);
            }
        return !0;
    }
}
exports.ModelPlayerNewFesActorPack = ModelPlayerNewFesActorPack;
