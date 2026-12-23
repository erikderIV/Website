const statsDisplay = document.getElementById("stats-display");
const calculationDisplay = document.getElementById("calculation-display");

const miningSpeed = document.getElementById("mining-speed");
const gemstoneMiningSpeed = document.getElementById("gemstone-mining-speed");
const dwarvenMetalMiningSpeed = document.getElementById("dwarven-metal-mining-speed");
const pristine = document.getElementById("pristine");
const miningFortune = document.getElementById("mining-fortune");
const oreFortune = document.getElementById("ore-fortune");
const blockFortune = document.getElementById("block-fortune");
const gemstoneFortune = document.getElementById("gemstone-fortune");
const dwarvenMetalFortune = document.getElementById("dwarven-metal-fortune");
const miningSpread = document.getElementById("mining-spread");
const hardstoneSpread = document.getElementById("hardstone-spread");
const gemstoneSpread = document.getElementById("gemstone-spread");
const blockOreSpread = document.getElementById("block-ore-spread");
const compact = document.getElementById("compact");
const titaniumInsanium = document.getElementById("titanium-insanium");
const skymallBuff = document.getElementById("skymall-buff");

const blockType = document.getElementById("block-type");
const sellOption = document.getElementById("sell-option");
const efficiency = document.getElementById("efficiency");
const category = document.getElementById("category");

const price = document.getElementById("price");
const baseDrop = document.getElementById("base-drop");
const blockStrength = document.getElementById("block-strength");
const miningSpeedToInstaBreak = document.getElementById("mining-speed-to-insta-break");
const miningSpeedSum = document.getElementById("mining-speed-sum");
const fortune = document.getElementById("fortune");
const spread = document.getElementById("spread");
const compactPercent = document.getElementById("compact-percent");
const averageDrop = document.getElementById("average-drop");
const profitPerBlock = document.getElementById("profit-per-block");
const miningTimeTicks = document.getElementById("mining-time-ticks");
const miningTimeSeconds = document.getElementById("mining-time-seconds");
const blocksPerMinute = document.getElementById("blocks-per-minute");
const profitPerHour = document.getElementById("profit-per-hour");


const blockTypes = {
    0: {
        name: "Coal Ore",
        type: "Ore",
        price: 2,
        blockStrength: 30,
        baseDrop: 5,
        miningSpeedToInstaBreak: 1801,
    },
    1: {
        name: "Iron Ore",
        type: "Ore",
        price: 2,
        blockStrength: 30,
        baseDrop: 1,
        miningSpeedToInstaBreak: 1801,
    },
    2: {
        name: "Gold Ore",
        type: "Ore",
        price: 3,
        blockStrength: 30,
        baseDrop: 1,
        miningSpeedToInstaBreak: 1801,
    },
    3: {
        name: "Lapis Lazuli Ore",
        type: "Ore",
        price: 1,
        blockStrength: 30,
        baseDrop: 11.5,
        miningSpeedToInstaBreak: 1801,
    },
    4: {
        name: "Redstone Ore",
        type: "Ore",
        price: 1,
        blockStrength: 30,
        baseDrop: 11.5,
        miningSpeedToInstaBreak: 1801,
    },
    5: {
        name: "Emerald Ore",
        type: "Ore",
        price: 0.5,
        blockStrength: 30,
        baseDrop: 5,
        miningSpeedToInstaBreak: 1801,
    },
    6: {
        name: "Diamond Ore",
        type: "Ore",
        price: 8,
        blockStrength: 30,
        baseDrop: 5,
        miningSpeedToInstaBreak: 1801,
    },
    7: {
        name: "Pure Coal",
        type: "Ore",
        price: 2,
        blockStrength: 600,
        baseDrop: 5,
        miningSpeedToInstaBreak: 36001,
    },
    8: {
        name: "Pure Iron",
        type: "Ore",
        price: 2,
        blockStrength: 600,
        baseDrop: 5,
        miningSpeedToInstaBreak: 36001,
    },
    9: {
        name: "Pure Gold",
        type: "Ore",
        price: 3,
        blockStrength: 600,
        baseDrop: 5,
        miningSpeedToInstaBreak: 36001,
    },
    10: {
        name: "Pure Lapis Lazuli",
        type: "Ore",
        price: 1,
        blockStrength: 600,
        baseDrop: 9,
        miningSpeedToInstaBreak: 36001,
    },
    11: {
        name: "Pure Redstone",
        type: "Ore",
        price: 1,
        blockStrength: 600,
        baseDrop: 9,
        miningSpeedToInstaBreak: 36001,
    },
    12: {
        name: "Pure Emerald",
        type: "Ore",
        price: 0.5,
        blockStrength: 600,
        baseDrop: 5,
        miningSpeedToInstaBreak: 36001,
    },
    13: {
        name: "Pure Diamond",
        type: "Ore",
        price: 8,
        blockStrength: 600,
        baseDrop: 5,
        miningSpeedToInstaBreak: 36001,
    },
    14: {
        name: "Nether Quartz Ore",
        type: "Ore",
        price: 4,
        blockStrength: 30,
        baseDrop: 1,
        miningSpeedToInstaBreak: 1801,
    },
    15: {
        name: "Pure Quartz",
        type: "Ore",
        price: 4,
        blockStrength: 600,
        baseDrop: 5,
        miningSpeedToInstaBreak: 36001,
    },
    16: {
        name: "Sulphur Ore",
        type: "Ore",
        price: 10,
        blockStrength: 500,
        baseDrop: 1,
        miningSpeedToInstaBreak: 30001,
    },
    17: {
        name: "Cobblestone",
        type: "Block",
        price: 1,
        blockStrength: 20,
        baseDrop: 1,
        miningSpeedToInstaBreak: 601,
    },
    18: {
        name: "Stone",
        type: "Block",
        price: 1,
        blockStrength: 15,
        baseDrop: 1,
        miningSpeedToInstaBreak: 451,
    },
    19: {
        name: "Sand",
        type: "Block",
        price: 2,
        blockStrength: 0.5,
        baseDrop: 1,
        miningSpeedToInstaBreak: 16,
    },
    20: {
        name: "Gravel",
        type: "Block",
        price: 4,
        blockStrength: 0.6,
        baseDrop: 1,
        miningSpeedToInstaBreak: 19,
    },
    21: {
        name: "Ice",
        type: "Block",
        price: 0.5,
        blockStrength: 5,
        baseDrop: 1,
        miningSpeedToInstaBreak: 151,
    },
    22: {
        name: "End Stone",
        type: "Block",
        price: 2,
        blockStrength: 30,
        baseDrop: 1,
        miningSpeedToInstaBreak: 901,
    },
    23: {
        name: "Obsidian",
        type: "Block",
        price: 7,
        blockStrength: 500,
        baseDrop: 1,
        miningSpeedToInstaBreak: 30001,
    },
    24: {
        name: "Netherrack",
        type: "Block",
        price: 1,
        blockStrength: 4,
        baseDrop: 1,
        miningSpeedToInstaBreak: 121,
    },
    25: {
        name: "Glowstone",
        type: "Block",
        price: 2,
        blockStrength: 0.3,
        baseDrop: 4,
        miningSpeedToInstaBreak: 10,
    },
    26: {
        name: "Red Sand",
        type: "Block",
        price: 5,
        blockStrength: 0.5,
        baseDrop: 1,
        miningSpeedToInstaBreak: 16,
    },
    27: {
        name: "Mycelium",
        type: "Block",
        price: 5,
        blockStrength: 0.5,
        baseDrop: 1,
        miningSpeedToInstaBreak: 16,
    },
    28: {
        name: "Hard Stone",
        type: "Block",
        price: 1,
        blockStrength: 50,
        baseDrop: 1,
        miningSpeedToInstaBreak: 1501,
    },
    29: {
        name: "Mithril (grey)",
        type: "Dwarven Metal",
        price: 5,
        blockStrength: 500,
        baseDrop: 1,
        miningSpeedToInstaBreak: 30001,
    },
    30: {
        name: "Mithril (turquoise)",
        type: "Dwarven Metal",
        price: 5,
        blockStrength: 800,
        baseDrop: 2,
        miningSpeedToInstaBreak: 48001,
    },
    31: {
        name: "Mithril (blue)",
        type: "Dwarven Metal",
        price: 5,
        blockStrength: 1500,
        baseDrop: 5,
        miningSpeedToInstaBreak: 90001,
    },
    32: {
        name: "Titanium",
        type: "Dwarven Metal",
        price: 20,
        blockStrength: 2000,
        baseDrop: 1,
        miningSpeedToInstaBreak: 120001,
    },
    33: {
        name: "Umber (orange)",
        type: "Dwarven Metal",
        price: 10,
        blockStrength: 5600,
        baseDrop: 1,
        miningSpeedToInstaBreak: 336001,
    },
    34: {
        name: "Umber (brown)",
        type: "Dwarven Metal",
        price: 10,
        blockStrength: 5600,
        baseDrop: 2,
        miningSpeedToInstaBreak: 336001,
    },
    35: {
        name: "Umber (Sandstone)",
        type: "Dwarven Metal",
        price: 10,
        blockStrength: 5600,
        baseDrop: 3,
        miningSpeedToInstaBreak: 336001,
    },
    36: {
        name: "Tungsten (Cobble)",
        type: "Dwarven Metal",
        price: 10,
        blockStrength: 5600,
        baseDrop: 1,
        miningSpeedToInstaBreak: 336001,
    },
    37: {
        name: "Tungsten (Clay)",
        type: "Dwarven Metal",
        price: 10,
        blockStrength: 5600,
        baseDrop: 3,
        miningSpeedToInstaBreak: 336001,
    },
    38: {
        name: "Glacite",
        type: "Dwarven Metal",
        price: 12,
        blockStrength: 6000,
        baseDrop: 1,
        miningSpeedToInstaBreak: 360001,
    },
    39: {
        name: "Ruby",
        type: "Gemstone",
        price: 3,
        blockStrength: 2500,
        baseDrop: 4,
        miningSpeedToInstaBreak: 150001,
    },
    40: {
        name: "Amber",
        type: "Gemstone",
        price: 3,
        blockStrength: 3000,
        baseDrop: 4,
        miningSpeedToInstaBreak: 180001,
    },
    41: {
        name: "Sapphire",
        type: "Gemstone",
        price: 3,
        blockStrength: 3000,
        baseDrop: 4,
        miningSpeedToInstaBreak: 180001,
    },
    42: {
        name: "Jade",
        type: "Gemstone",
        price: 3,
        blockStrength: 3000,
        baseDrop: 4,
        miningSpeedToInstaBreak: 180001,
    },
    43: {
        name: "Amethyst",
        type: "Gemstone",
        price: 3,
        blockStrength: 3000,
        baseDrop: 4,
        miningSpeedToInstaBreak: 180001,
    },
    44: {
        name: "Opal",
        type: "Gemstone",
        price: 3,
        blockStrength: 3000,
        baseDrop: 4,
        miningSpeedToInstaBreak: 180001,
    },
    45: {
        name: "Topaz",
        type: "Gemstone",
        price: 3,
        blockStrength: 3500,
        baseDrop: 4,
        miningSpeedToInstaBreak: 210001,
    },
    46: {
        name: "Jasper",
        type: "Gemstone",
        price: 3,
        blockStrength: 4000,
        baseDrop: 4,
        miningSpeedToInstaBreak: 240001,
    },
    47: {
        name: "Onyx",
        type: "Gemstone",
        price: 3,
        blockStrength: 4000,
        baseDrop: 4,
        miningSpeedToInstaBreak: 240001,
    },
    48: {
        name: "Aquamarine",
        type: "Gemstone",
        price: 3,
        blockStrength: 4000,
        baseDrop: 4,
        miningSpeedToInstaBreak: 240001,
    },
    49: {
        name: "Citrine",
        type: "Gemstone",
        price: 3,
        blockStrength: 4000,
        baseDrop: 4,
        miningSpeedToInstaBreak: 240001,
    },
    50: {
        name: "Peridot",
        type: "Gemstone",
        price: 3,
        blockStrength: 4000,
        baseDrop: 4,
        miningSpeedToInstaBreak: 240001,
    },
};


function calculate() {
    const type = blockTypes[blockType.value];

    baseDrop.textContent = type.baseDrop;
    blockStrength.textContent = type.blockStrength;
    miningSpeedToInstaBreak.textContent = type.miningSpeedToInstaBreak;
    
    price.textContent = getPrice(type, sellOption.value) + " Coins";

    let MINING_SPEED_SUM = Number(miningSpeed.value);
    let FORTUNE_SUM = Number(miningFortune.value);
    let SPREAD_SUM = Number(miningSpread.value);
    let COMPACT_SUM = getCompactChance(Number(compact.value));

    category.textContent = type.type;

    switch (type.type) {
        case "Ore":
            FORTUNE_SUM += Number(oreFortune.value);
            SPREAD_SUM += Number(blockOreSpread.value);
        break;
        case "Block":
            FORTUNE_SUM += Number(blockFortune.value);
            SPREAD_SUM += Number(blockOreSpread.value);

            if (type.name === "Hard Stone") {
                SPREAD_SUM += Number(hardstoneSpread.value);
            }
        break;
        case "Dwarven Metal":
            MINING_SPEED_SUM += Number(dwarvenMetalMiningSpeed.value);
            FORTUNE_SUM += Number(dwarvenMetalFortune.value);
        break;
        case "Gemstone":
            MINING_SPEED_SUM += Number(gemstoneMiningSpeed.value);
            FORTUNE_SUM += Number(gemstoneFortune.value);
            SPREAD_SUM = Number(gemstoneSpread.value);
            COMPACT_SUM = 0;
        break;
    }

    miningSpeedSum.textContent = MINING_SPEED_SUM;
    fortune.textContent = FORTUNE_SUM;
    spread.textContent = SPREAD_SUM;
    compactPercent.textContent = COMPACT_SUM + " %";

    let AVERAGE_DROP = 0;
    let PROFIT_PER_BLOCK = 0;
    let MINING_TIME_TICKS = 0;
    let MINING_TIME_SECONDS = 0;
    let BLOCKS_PER_MINUTE = 0;
    let PROFIT_PER_HOUR = 0;

    switch(type.type) {
        case "Ore":
        case "Block":
        case "Dwarven Metal":
            AVERAGE_DROP = type.baseDrop * (1 + FORTUNE_SUM / 100) + COMPACT_SUM / 100 * 160;
            PROFIT_PER_BLOCK = AVERAGE_DROP * getPrice(type, sellOption.value);
            MINING_TIME_TICKS = getMiningTime(type, MINING_SPEED_SUM);
            MINING_TIME_SECONDS = MINING_TIME_TICKS / 20;
            BLOCKS_PER_MINUTE = (1 + SPREAD_SUM / 100) * (60 / MINING_TIME_SECONDS * Number(efficiency.value) / 100);
            PROFIT_PER_HOUR = PROFIT_PER_BLOCK * BLOCKS_PER_MINUTE * 60;
        break;
        case "Gemstone":
            AVERAGE_DROP = type.baseDrop * (1 + 79 * pristine.value / 100) * (1 + FORTUNE_SUM / 100);
            PROFIT_PER_BLOCK = AVERAGE_DROP * getPrice(type, sellOption.value);
            MINING_TIME_TICKS = getMiningTime(type, MINING_SPEED_SUM);
            MINING_TIME_SECONDS = MINING_TIME_TICKS / 20;
            BLOCKS_PER_MINUTE = (1 + SPREAD_SUM / 100) * (60 / MINING_TIME_SECONDS * Number(efficiency.value) / 100);
            PROFIT_PER_HOUR = PROFIT_PER_BLOCK * BLOCKS_PER_MINUTE * 60;
        break;
    }

    averageDrop.textContent = AVERAGE_DROP.toFixed(2);
    profitPerBlock.textContent = PROFIT_PER_BLOCK.toFixed(2);
    miningTimeTicks.textContent = Number.isFinite(MINING_TIME_TICKS) ? MINING_TIME_TICKS.toFixed(2) : "-";
    miningTimeSeconds.textContent = Number.isFinite(MINING_TIME_SECONDS) ? MINING_TIME_SECONDS.toFixed(2) : "-";
    blocksPerMinute.textContent = BLOCKS_PER_MINUTE.toFixed(2);
    profitPerHour.textContent = PROFIT_PER_HOUR.toFixed(2);
}

function getPrice(type, sell) {
    switch (sell) {
        case "0": return type.price;
        case "1": return type.price;
        case "2": return type.price;
        default: return -1;
    }
}

function getCompactChance(level) {
    switch (level) {
        case 1: return 0.25;
        case 2: return 0.27;
        case 3: return 0.29;
        case 4: return 0.31;
        case 5: return 0.33;
        case 6: return 0.36;
        case 7: return 0.4;
        case 8: return 0.44;
        case 9: return 0.5;
        case 10: return 0.57;
        default: return 0;
    }
}

function getMiningTime(type, speed) {
    if (speed <= 0) {
        return Infinity;
    }

    if (speed >= type.miningSpeedToInstaBreak) {
        return 1;
    }

    return Math.max(4, Math.round(type.blockStrength * 30 / speed));
}

calculate();

document.querySelector(".mining-calculator").addEventListener("input", calculate);