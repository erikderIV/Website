// Liest Loadouts und Item-Stats aus einem SkyBlock-Profil und füllt die Eingabefelder.
(() => {
const FIELDS = {
	"Mining Speed": "mining-speed",
	"Gemstone Mining Speed": "gemstone-mining-speed",
	"Dwarven Metal Mining Speed": "dwarven-metal-mining-speed",
	"Pristine": "pristine",
	"Mining Fortune": "mining-fortune",
	"Ore Fortune": "ore-fortune",
	"Block Fortune": "block-fortune",
	"Gemstone Fortune": "gemstone-fortune",
	"Dwarven Metal Fortune": "dwarven-metal-fortune",
	"Mining Spread": "mining-spread",
	"Hardstone Spread": "hardstone-spread",
	"Gemstone Spread": "gemstone-spread",
	"Block Ore Spread": "block-ore-spread",
};

// Minimaler NBT-Leser (das Format, in dem Hypixel Items schickt)
function parseNbt(buffer) {
	const view = new DataView(buffer);
	const decoder = new TextDecoder();
	let pos = 0;
	const take = (size) => (pos += size) - size;
	const u8 = () => view.getUint8(take(1));
	const i32 = () => view.getInt32(take(4));
	const str = () => {
		const length = view.getUint16(take(2));
		return decoder.decode(new Uint8Array(buffer, take(length), length));
	};
	const list = (length, type) => Array.from({ length }, () => read(type));

	function read(type) {
		switch (type) {
			case 1: return view.getInt8(take(1));
			case 2: return view.getInt16(take(2));
			case 3: return i32();
			case 4: return view.getBigInt64(take(8));
			case 5: return view.getFloat32(take(4));
			case 6: return view.getFloat64(take(8));
			case 7: return list(i32(), 1);
			case 8: return str();
			case 9: { const itemType = u8(); return list(i32(), itemType); }
			case 10: {
				const result = {};
				for (let child = u8(); child !== 0; child = u8()) {
					const key = str();
					result[key] = read(child);
				}
				return result;
			}
			case 11: return list(i32(), 3);
			case 12: return list(i32(), 4);
			default: throw new Error("Unbekannter NBT-Typ " + type);
		}
	}

	const rootType = u8();
	str();
	return read(rootType);
}

// Base64 + gzip + NBT -> Liste der Items (leere Slots werden entfernt)
async function decodeItems(encoded) {
	const base64 = typeof encoded === "string" ? encoded : encoded?.data;
	if (!base64) return [];
	const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
	const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
	const nbt = parseNbt(await new Response(stream).arrayBuffer());
	return (nbt.i ?? []).filter((item) => item.tag?.ExtraAttributes);
}

const clean = (text = "") => text.replace(/§./g, "");

function itemStats(item) {
	const stats = {};
	for (const line of item.tag.display?.Lore ?? []) {
		const match = clean(line).match(/^[^A-Za-z]*([A-Za-z ]+): \+?(-?[\d,.]+)/);
		if (match && Object.hasOwn(FIELDS, match[1])) {
			const id = FIELDS[match[1]];
			stats[id] = (stats[id] ?? 0) + Number(match[2].replaceAll(",", ""));
		}
	}
	return stats;
}

// HOTM-Perks: [mögliche API-Namen, Feld, Wert pro Level, nur an diesem Ort]
const PERKS = [
	[["mining_speed"], "mining-speed", (l) => 20 * l],
	[["speedy_mineman", "mining_speed_2"], "mining-speed", (l) => 40 * l],
	[["mining_fortune"], "mining-fortune", (l) => 2 * l],
	[["fortunate_mineman", "mining_fortune_2"], "mining-fortune", (l) => 3 * l],
	[["efficient_miner"], "mining-spread", (l) => 3 * l],
	[["old_school"], "ore-fortune", (l) => 5 * l],
	[["professional"], "gemstone-mining-speed", (l) => 50 + 5 * l],
	[["mole"], "hardstone-spread", (l) => 50 + (l - 1) * 350 / 199],
	[["gem_lover", "fortunate"], "gemstone-fortune", (l) => 20 + 4 * l],
	[["blockhead"], "block-fortune", (l) => 5 * l],
	[["strong_arm"], "dwarven-metal-mining-speed", (l) => 5 * l],
	[["metal_head"], "dwarven-metal-fortune", (l) => 5 * l],
	[["mining_master"], "pristine", (l) => 0.1 * l],
	[["steady_hand"], "gemstone-spread", (l) => 0.1 * l, "mineshaft"],
	[["rags_to_riches"], "mining-fortune", (l) => 4 * l, "mineshaft"],
	[["eager_adventurer"], "mining-speed", (l) => 4 * l, "mineshaft"],
];

// Set-Boni (volles Set = 4 Teile)
const SETS = {
	"Dwarf Wannabe": { where: "dwarven", stats: () => ({ "mining-speed": 30, "mining-fortune": 5 }) },
	"True Dwarf": { where: "dwarven", stats: () => ({ "mining-speed": 50, "mining-fortune": 40 }) },
	"Gemstone Gatherer": { where: "hollows", stats: () => ({ "mining-fortune": 25 }) },
	"Expert Miner": { stats: (level) => ({ "mining-speed": 2 * level }) },
};

// Gesamt-XP, die für Mining Level 1 bis 60 gebraucht wird
const SKILL_XP = [50, 175, 375, 675, 1175, 1925, 2925, 4425, 6425, 9925, 14925, 22425, 32425, 47425, 67425,
	97425, 147425, 222425, 322425, 522425, 822425, 1222425, 1722425, 2322425, 3022425, 3822425, 4722425,
	5722425, 6822425, 8022425, 9322425, 10722425, 12222425, 13822425, 15522425, 17322425, 19222425,
	21222425, 23322425, 25522425, 27822425, 30222425, 32722425, 35322425, 38072425, 40972425, 44072425,
	47472425, 51172425, 55172425, 59472425, 64072425, 68972425, 74172425, 79672425, 85472425, 91572425,
	97972425, 104672425, 111672425];

// Pet-Daten kommen live aus dem NotEnoughUpdates-Repo
const REPO = "https://raw.githubusercontent.com/NotEnoughUpdates/NotEnoughUpdates-REPO/master/constants/";
let petData = null;
const getJson = async (file) => {
	const response = await fetch(REPO + file);
	if (!response.ok) throw new Error("HTTP " + response.status);
	return response.json();
};
const loadPetData = () => Promise.all([getJson("pets.json"), getJson("petnums.json")])
	.then(([pets, nums]) => { petData = { pets, nums }; })
	.catch((error) => console.error("Pet-Daten fehlen:", error));

function petStats(pet) {
	const range = petData?.nums[pet.type]?.[pet.tier];
	if (!range?.["1"] || !range["100"]) return null;
	const offset = petData.pets.pet_rarity_offset[pet.tier];
	let level = 1;
	let xp = pet.exp ?? 0;
	for (const needed of petData.pets.pet_levels.slice(offset, offset + 99)) {
		if (xp < needed) break;
		xp -= needed;
		level++;
	}
	const stats = {};
	for (const [name, id] of Object.entries(FIELDS)) {
		const key = name.toUpperCase().replaceAll(" ", "_");
		const low = range["1"].statNums?.[key] ?? 0;
		const high = range["100"].statNums?.[key] ?? 0;
		if (high) stats[id] = low + (high - low) * (level - 1) / 99;
	}
	return { level, stats };
}

// Alles, was nicht in den Item-Beschreibungen steht
function otherSources(member, items, pet, where) {
	const sources = [];
	const xp = member.player_data?.experience?.SKILL_MINING;
	const level = SKILL_XP.filter((needed) => (xp ?? 0) >= needed).length;
	sources.push([`Mining Level ${level}${xp == null ? " (Skills API aus?)" : ""}`, { "mining-fortune": 4 * level }]);

	const nodes = member.skill_tree?.nodes?.mining ?? {};
	for (const [ids, field, value, only] of PERKS) {
		const id = ids.find((name) => nodes[name] > 0);
		if (!id || nodes["toggle_" + id] === false || (only && only !== where)) continue;
		sources.push([`HOTM ${ids[0].replaceAll("_", " ")} ${nodes[id]}`, { [field]: value(nodes[id]) }]);
	}

	const result = pet && petStats(pet);
	if (result) sources.push([`Pet ${petName(pet)} Level ${result.level}`, result.stats]);

	for (const [name, set] of Object.entries(SETS)) {
		const pieces = items.filter((item) =>
			item.tag.display?.Lore?.some((line) => clean(line).includes("Bonus: " + name))).length;
		if (pieces >= 4 && (!set.where || set.where === where)) sources.push([`Set-Bonus ${name}`, set.stats(level)]);
	}
	return sources;
}

let state = null;
let version = 0;

const ARMOR = ["HELMET", "CHESTPLATE", "LEGGINGS", "BOOTS"];
const EQUIPMENT = [1, 2, 3, 4].map((n) => "EQUIPMENT_SLOT_" + n);
const COLORS = ["#000", "#00a", "#0a0", "#0aa", "#a00", "#a0a", "#fa0", "#aaa",
	"#555", "#55f", "#5f5", "#5ff", "#f55", "#f5f", "#ff5", "#fff"];

function element(tag, className, text = "") {
	const node = document.createElement(tag);
	node.className = className;
	node.textContent = text;
	return node;
}

const panel = element("div", "loadout-panel");
panel.hidden = true;

function addSelect(text, onChange) {
	const label = element("label", "", text);
	const select = element("select", "");
	label.append(select);
	panel.append(label);
	select.addEventListener("change", onChange);
	return select;
}

const loadoutSelect = addSelect("Loadout", () => { useLoadout(); apply(); });
const armorSelect = addSelect("Rüstung (Wardrobe)", () => apply());
const equipmentSelect = addSelect("Equipment (Wardrobe)", () => apply());
const toolSelect = addSelect("Werkzeug", () => apply());
const petSelect = addSelect("Pet", () => apply());
const placeSelect = addSelect("Ort", () => apply());
for (const [value, text] of [["", "Anderer Ort"], ["dwarven", "Dwarven Mines"],
	["hollows", "Crystal Hollows"], ["mineshaft", "Glacite Mineshaft"]]) {
	placeSelect.append(new Option(text, value));
}
const note = element("p", "");
note.setAttribute("aria-live", "polite");
const itemDisplay = element("div", "item-display");
panel.append(note, itemDisplay);
document.querySelector(".mining-calculator").before(panel);

// Minecraft-Farbcodes als farbige Spans darstellen
function colored(tag, text = "") {
	const node = element(tag, "");
	let color = "";
	for (const [i, part] of text.split(/§(.)/).entries()) {
		if (i % 2) {
			const index = "0123456789abcdef".indexOf(part);
			if (index >= 0) color = COLORS[index];
			else if (part === "r") color = "";
		} else if (part) {
			const span = element("span", "", part);
			span.style.color = color;
			node.append(span);
		}
	}
	return node;
}

function itemCard(item) {
	const card = element("details", "item-card");
	const lore = element("div", "item-lore");
	lore.append(...(item.tag.display?.Lore ?? []).map((line) => colored("div", line)));
	card.append(colored("summary", item.tag.display?.Name), lore);
	return card;
}

function showGroup(title, items) {
	const group = element("section", "item-group");
	group.append(element("h2", "", title));
	group.append(...(items.length ? items.map(itemCard) : [element("span", "", "Nichts ausgewählt")]));
	itemDisplay.append(group);
}

const numbered = (object) => Object.entries(object ?? {}).filter(([key]) => /^\d+$/.test(key));

// Alle Wardrobe-Sets einlesen; "" ist das, was gerade getragen wird
async function readSets(sets, worn, slots) {
	const result = { "": await decodeItems(worn) };
	for (const [id, set] of numbered(sets)) {
		if (Number(id) === sets.equipped_set) continue;
		const items = (await Promise.all(slots.map((slot) => decodeItems(set[slot])))).flat();
		if (items.length) result[id] = items;
	}
	return result;
}

function fillSets(select, sets) {
	select.replaceChildren(...Object.entries(sets).map(([id, items]) => {
		const names = items.map((item) => clean(item.tag.display?.Name)).join(", ");
		return new Option(id ? `Set ${id}: ${names}` : `Aktuell angezogen: ${names || "nichts"}`, id);
	}));
}

const petName = (pet) => `${pet.type.replaceAll("_", " ").toLowerCase()} (${pet.tier.toLowerCase()})`;
const petId = (pet) => pet.uuid ?? pet.uniqueId ?? pet.type;

// Ein Loadout stellt nur die anderen Auswahlfelder ein
function useLoadout() {
	const { member, sets, pets } = state;
	const loadout = member.loadout?.loadouts?.[loadoutSelect.value];
	const pick = (kind, setId) => setId == null || setId === member.loadout?.[kind]?.equipped_set || !sets[kind][setId] ? "" : String(setId);

	armorSelect.value = pick("armor", loadout?.armor_set_id);
	equipmentSelect.value = pick("equipment", loadout?.equipment_set_id);
	const pet = pets.find((p) => [p.uuid, p.uniqueId].includes(loadout?.pet)) ?? pets.find((p) => p.active);
	petSelect.value = pet ? petId(pet) : "";
}

function apply() {
	if (!state) return;
	const armor = state.sets.armor[armorSelect.value] ?? [];
	const equipment = state.sets.equipment[equipmentSelect.value] ?? [];
	const tool = state.tools[toolSelect.value];
	const items = [...armor, ...equipment, ...(tool ? [tool] : []), ...state.accessories];

	const totals = {};
	for (const item of items) {
		for (const [id, value] of Object.entries(itemStats(item))) {
			totals[id] = (totals[id] ?? 0) + value;
		}
	}
	const pet = state.pets.find((p) => petId(p) === petSelect.value);
	const sources = otherSources(state.member, [...armor, ...equipment], pet, placeSelect.value);
	for (const [, stats] of sources) {
		for (const [id, value] of Object.entries(stats)) {
			totals[id] = (totals[id] ?? 0) + value;
		}
	}
	state.totals = totals;
	state.bonus = loadBonus();

	for (const id of Object.values(FIELDS)) {
		const value = (totals[id] ?? 0) + (state.bonus[id] ?? 0);
		document.getElementById(id).value = Math.round(value * 100) / 100;
	}
	document.getElementById("compact").value = tool?.tag.ExtraAttributes.enchantments?.compact ?? 0;
	document.getElementById("titanium-insanium").value = state.member.skill_tree?.nodes?.mining?.titanium_insanium ?? 0;
	calculate();

	note.textContent = (petData ? "" : "Pet-Daten konnten nicht geladen werden. ") +
		"Weicht ein Wert vom Spiel ab, trag den Ingame-Wert ein. Der Unterschied wird gemerkt.";

	itemDisplay.replaceChildren();
	const list = element("section", "item-group");
	list.append(element("h2", "", "Weitere Quellen"), ...sources.map(([name, stats]) => element("div", "",
		`${name}: ` + Object.entries(stats).map(([id, value]) =>
			`+${Math.round(value * 100) / 100} ${Object.keys(FIELDS).find((key) => FIELDS[key] === id)}`).join(", "))));
	itemDisplay.append(list);
	showGroup("Rüstung", armor);
	showGroup("Equipment", equipment);
	showGroup("Werkzeug", tool ? [tool] : []);
	showGroup(`Accessoires mit Mining-Stats (${state.accessories.length})`, state.accessories);
}

// Manuelle Korrekturen als Bonus pro Profil und Pet speichern
const bonusKey = () => `mining-bonus-v2:${state.key}:${petSelect.value}`;

function loadBonus() {
	try {
		return JSON.parse(localStorage.getItem(bonusKey())) ?? {};
	} catch {
		return {};
	}
}

statsDisplay.addEventListener("input", (event) => {
	const { id, value } = event.target;
	if (!state?.totals || !Object.values(FIELDS).includes(id)) return;
	state.bonus[id] = Number(value) - (state.totals[id] ?? 0);
	try {
		localStorage.setItem(bonusKey(), JSON.stringify(state.bonus));
	} catch {}
});

window.clearProfile = () => {
	state = null;
	version++;
	panel.hidden = true;
};

window.showProfile = async (member, key) => {
	window.clearProfile();
	const current = version;
	panel.hidden = false;
	for (const select of [loadoutSelect, armorSelect, equipmentSelect, toolSelect, petSelect]) select.replaceChildren();
	itemDisplay.replaceChildren();
	note.textContent = "Items werden eingelesen …";

	const inventory = member.inventory;
	if (!inventory) {
		note.textContent = "Keine Items sichtbar. Aktiviere im Spiel die Inventory API.";
		return;
	}

	try {
		const decodeAll = async (list) => (await Promise.all(list.map(decodeItems))).flat();
		const [armor, equipment, all, bag] = await Promise.all([
			readSets(member.loadout?.armor, inventory.inv_armor, ARMOR),
			readSets(member.loadout?.equipment, inventory.equipment_contents, EQUIPMENT),
			decodeAll([inventory.inv_contents, inventory.ender_chest_contents,
				...Object.values(inventory.backpack_contents ?? {})]),
			decodeItems(inventory.bag_contents?.talisman_bag),
			loadPetData(),
		]);
		if (current !== version) return;

		const speed = (item) => itemStats(item)["mining-speed"] ?? 0;
		const tools = all.filter((item) =>
			/DRILL|PICKAXE|GAUNTLET|CHISEL|PICKONIMBUS/.test(item.tag.ExtraAttributes.id) &&
			(speed(item) || itemStats(item)["mining-fortune"])
		).sort((a, b) => speed(b) - speed(a));

		// Doppelte Accessoires zählen nur einmal
		const accessories = [...new Map(bag
			.filter((item) => Object.keys(itemStats(item)).length)
			.map((item) => [item.tag.ExtraAttributes.id, item])).values()];
		const pets = member.pets_data?.pets ?? [];

		state = { member, key, tools, accessories, pets, sets: { armor, equipment }, bonus: {}, totals: null };

		loadoutSelect.add(new Option("Aktuell angezogen", ""));
		for (const [id, loadout] of numbered(member.loadout?.loadouts)) {
			loadoutSelect.add(new Option(clean(loadout.name) || `Loadout ${id}`, id));
		}
		fillSets(armorSelect, armor);
		fillSets(equipmentSelect, equipment);
		tools.forEach((tool, i) => toolSelect.add(new Option(clean(tool.tag.display?.Name), i)));
		if (!tools.length) toolSelect.add(new Option("Kein Werkzeug gefunden", ""));
		petSelect.add(new Option("Kein Pet", ""));
		for (const pet of pets) petSelect.add(new Option(petName(pet), petId(pet)));

		useLoadout();
		apply();
	} catch (error) {
		console.error(error);
		note.textContent = "Die Items konnten nicht gelesen werden. Details stehen in der Konsole.";
	}
};
})();
