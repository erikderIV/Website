const input = document.getElementById("username");
const uuidApi = "https://api.minecraftservices.com/minecraft/profile/lookup/name/";

async function handleInput(event) {
	const uuid = getUuid(event.target.value);
	
	console.log(uuid);
}

async function getUuid(name) {
	try {
		const response = await fetch(uuidApi + name);
		
		if (!response.ok) {
			throw new Error(`HTTP Fehler: ${response.status}`);
		}
		
		const data = await response.json();
		
		console.log(data);
	} catch(error) {
		console.error(error + " with " + name);
	}
}

input.addEventListener("input", handleInput);
