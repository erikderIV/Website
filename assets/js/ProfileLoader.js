const input = document.getElementById("username");
const searchDisplay = document.getElementById("search-display");
const profilesDisplay = document.getElementById("profiles-display");

async function search(event) {
	const username = event.target.value;

	if (!username || username.length < 3 || username.length > 16 || username.includes("@") || username.includes("#") || username.includes("!") || username.includes("-") || username.includes("ä") || username.includes("ü") || username.includes("ö")) {
		return;
	}

	const data = await getData(username, null, null);

	searchDisplay.innerHTML = "";
	searchDisplay.classList.remove("has-result");
	searchDisplay.removeAttribute("tabindex");
	searchDisplay.removeAttribute("role");
	profilesDisplay.innerHTML = "";

	if (data === null) {
		return;
	}

	const player = data.player;

	const img = document.createElement("img");

	img.src = player.avatar;
	img.alt = "Profile Picture";
	img.className = "avatar";

	const info = document.createElement("div");
	info.className = "player-info";

	const name = document.createElement("span");
	name.className = "player-name";
	name.textContent = player.username;

	const id = document.createElement("span");
	id.className = "player-id";
	id.textContent = player.id;

	info.append(name, id);

	const hint = document.createElement("span");
	hint.className = "search-hint";
	hint.textContent = "Load profiles";

	searchDisplay.append(img, info, hint);
	searchDisplay.classList.add("has-result");
	searchDisplay.tabIndex = 0;
	searchDisplay.setAttribute("role", "button");

	searchDisplay.dataset.username = player.username;
}

async function loadProfiles(event) {
	const username = searchDisplay.dataset.username;

	const data = await getData(username, "profiles", null);

	profilesDisplay.innerHTML = "";
	
	if (data === null) {
		return;
	}

	if (!data.profiles.success) {
		return;
	}

	const profiles = data.profiles.profiles;

	for (const profile of profiles) {
		const span = document.createElement("button");

		span.type = "button";
		span.className = "profile-chip";
		span.textContent = profile.cute_name;

		if (profile.selected) {
			span.classList.add("profile-selected");
		}

		span.dataset.username = data.player.username;
		span.dataset.profileId = profile.profile_id;

		span.addEventListener("click", loadProfile);

		profilesDisplay.appendChild(span);
	}
}

async function loadProfile(event) {
	const span = event.currentTarget;

	for (const chip of profilesDisplay.children) {
		chip.classList.toggle("profile-active", chip === span);
	}

	const username = span.dataset.username;
	const id = span.dataset.profileId;

	const data = await getData(username, "profile", id);

	if (data === null) {
		return;
	}

	if (!data.profile.success) {
		return;
	}

	const profile = data.profile.profile;

	console.log(profile);
}

async function getData(username, hypixelRequest, profile) {
	if (!username) {
		throw new Error(`USERNAME_ERROR`);
	}

	const params = new URLSearchParams({
		name: username
	});

	if (hypixelRequest) {
		params.append("hypixelRequest", hypixelRequest);
	}

	if (profile) {
		params.append("profile", profile);
	}

	const url = `https://spring-mountain-e393.hofmannerik9-920.workers.dev/?${params}`;

	try {
		const response = await fetch(url);

		if (!response.ok) {
			throw new Error(`HTTP_Fehler: ${response.status}`);
		}

		const data = await response.json();

		if (data.success) {
			return data;
		}
		else {
			throw new Error(`API_Fehler: ${response.status}`);
		}
	} catch(error) {
		console.error(`${error} \nName: ${username} \nhypixelRequest: ${hypixelRequest} \nProfile: ${profile} \nURL: ${url}`);

		return null;
	}
}

input.addEventListener("input", search);
searchDisplay.addEventListener("click", loadProfiles);
searchDisplay.addEventListener("keydown", (e) => {
	if (e.key === "Enter" || e.key === " ") {
		e.preventDefault();
		loadProfiles(e);
	}
});