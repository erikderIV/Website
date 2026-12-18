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
const compact = document.getElementById("compact");
const titaniumInsanium = document.getElementById("titanium-insanium");
const skymallBuff = document.getElementById("skymall-buff");

const blockType = document.getElementById("block-type");
const sellOption = document.getElementById("sell-option");
const efficiency = document.getElementById("efficiency");

const price = document.getElementById("price");
const baseDrop = document.getElementById("base-drop");
const blockStrength = document.getElementById("block-strength");
const miningSpeedToInstaBreak = document.getElementById("mining-speed-to-insta-break");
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
		price: 2,
		baseDrop: 5,
		blockStrength: 30,
	},
}

async function calculate() {
	console.log(blockType.value);
}

miningSpeed.addEventListener("input", calculate);