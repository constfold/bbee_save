"use strict";
(Object.defineProperty(exports, "__esModule", { value: !0 }),
    (exports.ModelPlayerNewRecord =
        exports.ModelPlayerNewBossRushRecord =
        exports.ModelPlayerNewMusicPack =
        exports.ModelPlayerNewConsciousInfo =
        exports.ModelPlayerNewHeatRecord =
        exports.ModelPlayerNewExtraState =
        exports.ModelPlayerNewConsciousCrystalPack =
        exports.ModelPlayerNewSkinPack =
        exports.ModelPlayerNewDungeonInfo =
        exports.ModelPlayerNewCurrencyPack =
        exports.ModelPlayerNewBaseActorPack =
        exports.ModelPlayerNewItemPack =
            void 0));
const DataSave_1 = require("../../Core/DataSave"),
    P = require("../../Gen/pbdef"),
    Util_1 = require("../../Core/Util");
class ModelPlayerNewItemPack extends DataSave_1.DataSaveCore.DataSaveWrapper {
    static PrototypeAnalyzerId = 4001;
    constructor() {
        var e = P.STPlayerNewItemPack.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    BuildItemPack(e) {
        ((e = e || new P.STItemPack()),
            (this.data.itemPack = Util_1.U.DeepCopy(e)));
    }
    get itemPack() {
        return (
            this.data.itemPack || (this.data.itemPack = new P.STItemPack()),
            this.data.itemPack
        );
    }
    SetEaResourcePrototypeAnalyzer(e) {
        this.data.itemPack || (this.data.itemPack = new P.STItemPack({ dict: {} }));
        var t =
            this.data.itemPack.dict[ModelPlayerNewItemPack.PrototypeAnalyzerId]
                ?.count ?? 0;
        this.data.itemPack.dict[ModelPlayerNewItemPack.PrototypeAnalyzerId] =
            new P.STItem({
                id: ModelPlayerNewItemPack.PrototypeAnalyzerId,
                count: t + e,
            });
    }
}
exports.ModelPlayerNewItemPack = ModelPlayerNewItemPack;
class ModelPlayerNewBaseActorPack
    extends DataSave_1.DataSaveCore.DataSaveWrapper
{
    constructor() {
        var e = P.STPlayerNewBaseActorPack.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    BuildBaseActorPack(e) {
        ((e = e || new P.STBaseActorPack()),
            (this.data.baseActorPack = Util_1.U.DeepCopy(e)));
    }
    get baseActorPack() {
        return (
            this.data.baseActorPack ||
                (this.data.baseActorPack = new P.STBaseActorPack()),
            this.data.baseActorPack
        );
    }
}
exports.ModelPlayerNewBaseActorPack = ModelPlayerNewBaseActorPack;
class ModelPlayerNewCurrencyPack
    extends DataSave_1.DataSaveCore.DataSaveWrapper
{
    constructor() {
        var e = P.STPlayerNewCurrencyPack.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    BuildCurrencyPack(e) {
        ((e = e || new P.STCurrencyPack()),
            (this.data.currencyPack = Util_1.U.DeepCopy(e)));
    }
    get currencyPack() {
        return (
            this.data.currencyPack ||
                (this.data.currencyPack = new P.STCurrencyPack()),
            this.data.currencyPack
        );
    }
    SetEaResourceAcePoint(e) {
        this.data.currencyPack ||
            (this.data.currencyPack = new P.STCurrencyPack({ dict: {} }));
        var t =
            this.data.currencyPack.dict[P.EResourceTypeCurrencyId.Coin]?.count ?? 0;
        this.data.currencyPack.dict[P.EResourceTypeCurrencyId.Coin] =
            new P.STCurrency({ id: P.EResourceTypeCurrencyId.Coin, count: t + e });
    }
}
exports.ModelPlayerNewCurrencyPack = ModelPlayerNewCurrencyPack;
class ModelPlayerNewDungeonInfo
    extends DataSave_1.DataSaveCore.DataSaveWrapper
{
    constructor() {
        var e = P.STPlayerNewDungeonInfo.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    BuildDungeonInfo(e) {
        ((e = e || new P.STPlayerDungeon({ record: new P.STBreedDungeonRecord() })),
            (this.data.dungeonInfo = Util_1.U.DeepCopy(e)));
    }
    get dungeonInfo() {
        return (
            this.data.dungeonInfo ||
                (this.data.dungeonInfo = new P.STPlayerDungeon({
                    record: new P.STBreedDungeonRecord(),
                })),
            this.data.dungeonInfo.record.seriesBlessCount ||
                (this.data.dungeonInfo.record.seriesBlessCount = {}),
            this.data.dungeonInfo
        );
    }
}
exports.ModelPlayerNewDungeonInfo = ModelPlayerNewDungeonInfo;
class ModelPlayerNewSkinPack extends DataSave_1.DataSaveCore.DataSaveWrapper {
    constructor() {
        var e = P.STPlayerNewSkinPack.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    BuildSkinPack(e) {
        ((e = e || new P.STSkinPack()),
            (this.data.skinPack = Util_1.U.DeepCopy(e)));
    }
    get skinPack() {
        return (
            this.data.skinPack || (this.data.skinPack = new P.STSkinPack()),
            this.data.skinPack
        );
    }
}
exports.ModelPlayerNewSkinPack = ModelPlayerNewSkinPack;
class ModelPlayerNewConsciousCrystalPack
    extends DataSave_1.DataSaveCore.DataSaveWrapper
{
    constructor() {
        var e = P.STPlayerNewConsciousCrystalPack.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    BuildConsciousCrystalPack(e) {
        ((e = e || new P.STConsciousCrystalPack()),
            (this.data.consciousCrystalPack = Util_1.U.DeepCopy(e)));
    }
    get consciousCrystalPack() {
        return (
            this.data.consciousCrystalPack ||
                (this.data.consciousCrystalPack = new P.STConsciousCrystalPack()),
            this.data.consciousCrystalPack
        );
    }
}
exports.ModelPlayerNewConsciousCrystalPack = ModelPlayerNewConsciousCrystalPack;
class ModelPlayerNewExtraState extends DataSave_1.DataSaveCore.DataSaveWrapper {
    constructor() {
        var e = P.STPlayerNewExtraState.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    BuildExtraState(e) {
        (e ||
            ((e = new P.SMPlayerExtraState()).shopStatus ||
                (e.shopStatus = new P.SMPlayerExtraState.ShopStatus({
                    goodEffectMap: {},
                    status: {},
                })),
            e.flowerStatus ||
                (e.flowerStatus = new P.SMPlayerExtraState.FlowerStatus({
                    canWatering: !0,
                })),
            e.musicPlayerStatus ||
                (e.musicPlayerStatus = new P.SMPlayerExtraState.MusicPlayerStatus({
                    map: {},
                })),
            e.iceyStatus
                ? 0 == e.iceyStatus.roomIndex && (e.iceyStatus.roomIndex = 1)
                : (e.iceyStatus = new P.SMIceyBattle({ roomIndex: 1 })),
            e.dbsGuideStatus) ||
            (e.dbsGuideStatus = new P.SMPlayerExtraState.DBSGuideStatus()),
            (this.data.extraState = Util_1.U.DeepCopy(e)));
    }
    get extraState() {
        return (
            this.data.extraState ||
                (this.data.extraState = new P.SMPlayerExtraState()),
            this.data.extraState.shopStatus ||
                (this.data.extraState.shopStatus = new P.SMPlayerExtraState.ShopStatus({
                    goodEffectMap: {},
                    status: {},
                })),
            this.data.extraState.flowerStatus ||
                (this.data.extraState.flowerStatus =
                    new P.SMPlayerExtraState.FlowerStatus({ canWatering: !0 })),
            this.data.extraState.musicPlayerStatus ||
                (this.data.extraState.musicPlayerStatus =
                    new P.SMPlayerExtraState.MusicPlayerStatus({ map: {} })),
            this.data.extraState.iceyStatus
                ? 0 == this.data.extraState.iceyStatus.roomIndex &&
                    (this.data.extraState.iceyStatus.roomIndex = 1)
                : (this.data.extraState.iceyStatus = new P.SMIceyBattle({
                        roomIndex: 1,
                    })),
            this.data.extraState.dbsGuideStatus ||
                (this.data.extraState.dbsGuideStatus =
                    new P.SMPlayerExtraState.DBSGuideStatus()),
            this.data.extraState
        );
    }
}
exports.ModelPlayerNewExtraState = ModelPlayerNewExtraState;
class ModelPlayerNewHeatRecord extends DataSave_1.DataSaveCore.DataSaveWrapper {
    constructor() {
        var e = P.STPlayerNewHeatRecord.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    BuildHeatRecord(e) {
        (e ||
            ((e = new P.SMHeatRecord({
                selectMap: new P.SMHeatRecord.SelectRecordMap({ punishLevelMap: {} }),
                effectMap: new P.SMHeatRecord.EffectSwitchMap({
                    heatEffectSwitchMap: {},
                }),
                actorRewardMap: {},
                actorMaxHeat: {},
                conditionReachCount: {},
            })).selectMap.expertPunishLevelMap ||
                (e.selectMap.expertPunishLevelMap = {}),
            e.effectMap.expertHeatEffectSwitchMap) ||
            (e.effectMap.expertHeatEffectSwitchMap = {}),
            (this.data.heatRecord = Util_1.U.DeepCopy(e)));
    }
    get heatRecord() {
        return (
            this.data.heatRecord ||
                (this.data.heatRecord = new P.SMHeatRecord({
                    selectMap: new P.SMHeatRecord.SelectRecordMap({ punishLevelMap: {} }),
                    effectMap: new P.SMHeatRecord.EffectSwitchMap({
                        heatEffectSwitchMap: {},
                    }),
                    actorRewardMap: {},
                    actorMaxHeat: {},
                    conditionReachCount: {},
                })),
            this.data.heatRecord.selectMap.expertPunishLevelMap ||
                (this.data.heatRecord.selectMap.expertPunishLevelMap = {}),
            this.data.heatRecord.effectMap.expertHeatEffectSwitchMap ||
                (this.data.heatRecord.effectMap.expertHeatEffectSwitchMap = {}),
            this.data.heatRecord
        );
    }
}
exports.ModelPlayerNewHeatRecord = ModelPlayerNewHeatRecord;
class ModelPlayerNewConsciousInfo
    extends DataSave_1.DataSaveCore.DataSaveWrapper
{
    constructor() {
        var e = P.STPlayerNewConsciousInfo.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    BuildConsciousInfo(e) {
        (e || (e = new P.SMConsciousInfo()).crystalTask || (e.crystalTask = {}),
            (this.data.consciousInfo = Util_1.U.DeepCopy(e)));
    }
    get consciousInfo() {
        return (
            this.data.consciousInfo ||
                (this.data.consciousInfo = new P.SMConsciousInfo()),
            this.data.consciousInfo.crystalTask ||
                (this.data.consciousInfo.crystalTask = {}),
            this.data.consciousInfo
        );
    }
}
exports.ModelPlayerNewConsciousInfo = ModelPlayerNewConsciousInfo;
class ModelPlayerNewMusicPack extends DataSave_1.DataSaveCore.DataSaveWrapper {
    constructor() {
        var e = P.STPlayerNewMusicPack.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    BuildMusicPack(e) {
        ((e = e || new P.STMusicPack({ musics: [] })),
            (this.data.musicPack = Util_1.U.DeepCopy(e)));
    }
    get musicPack() {
        var e;
        return (
            this.data.musicPack ||
                ((e = new P.STMusicPack({ musics: [] })), (this.data.musicPack = e)),
            this.data.musicPack
        );
    }
}
exports.ModelPlayerNewMusicPack = ModelPlayerNewMusicPack;
class ModelPlayerNewBossRushRecord
    extends DataSave_1.DataSaveCore.DataSaveWrapper
{
    constructor() {
        var e = P.STPlayerNewBossRushRecord.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    BuildBossRushRecord(e) {
        ((e =
            e ||
            new P.SMBossRushRecord({
                singleRecord: new P.SMBossRushRecord.Record({
                    comboMap: {},
                    actorMap: {},
                }),
                multiRecord: new P.SMBossRushRecord.Record({
                    comboMap: {},
                    actorMap: {},
                }),
            })),
            (this.data.bossRushRecord = Util_1.U.DeepCopy(e)));
    }
    get bossRushRecord() {
        var e;
        return (
            this.data.bossRushRecord ||
                ((e = new P.SMBossRushRecord({
                    singleRecord: new P.SMBossRushRecord.Record({
                        comboMap: {},
                        actorMap: {},
                    }),
                    multiRecord: new P.SMBossRushRecord.Record({
                        comboMap: {},
                        actorMap: {},
                    }),
                })),
                (this.data.bossRushRecord = e)),
            this.data.bossRushRecord
        );
    }
}
exports.ModelPlayerNewBossRushRecord = ModelPlayerNewBossRushRecord;
class ModelPlayerNewRecord extends DataSave_1.DataSaveCore.DataSaveWrapper {
    constructor() {
        var e = P.STPlayerNewRecord.create();
        (super(), super.init(e));
    }
    static get Instance() {
        return (this._instance || (this._instance = new this()), this._instance);
    }
    Initialize(e) {
        super.Initialize(e);
    }
    BuildRecord(e) {
        (e ||
            (((e = new P.SMRecord()).actorMap = {}),
            (e.tryoutTimeMap = {}),
            (e.monsterKilled = {})),
            (this.data.record = Util_1.U.DeepCopy(e)));
    }
    get record() {
        var e;
        return (
            this.data.record ||
                (((e = new P.SMRecord()).actorMap = {}),
                (e.tryoutTimeMap = {}),
                (e.monsterKilled = {}),
                (this.data.record = e)),
            this.data.record.actorMap || (this.data.record.actorMap = {}),
            this.data.record.tryoutTimeMap || (this.data.record.tryoutTimeMap = {}),
            this.data.record.monsterKilled || (this.data.record.monsterKilled = {}),
            this.data.record
        );
    }
}
exports.ModelPlayerNewRecord = ModelPlayerNewRecord;
