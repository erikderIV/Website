const input = document.getElementById("username");
const uuidApi = "https://playerdb.co/api/player/minecraft/";

async function handleInput(event) {
	const username = event.target.value;
	
	try {
		const response = await fetch(uuidApi + username);
		
		if (!response.ok) {
			throw new Error(`HTTP Fehler: ${response.status}`);
		}
		
		const data = await response.json();
	} catch(error) {
		console.error(error);
	}
	
	const uuid = data.player.raw_id;
	
	console.log(uuid);
}

input.addEventListener("input", handleInput);
