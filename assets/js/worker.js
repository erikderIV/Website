async function handleRequest(request, env, ctx) {
		const url = new URL(request.url);
		const username = url.searchParams.get("name");
		const profile = url.searchParams.get("profile");
		const hypixelRequest = url.searchParams.get("hypixelRequest");

		if (!username || !/^[A-Za-z0-9_]{3,16}$/.test(username)) {
			return new Response(JSON.stringify({
				success: false,
				error: "USERNAME_NOT_VALID",
				player: {},
				profiles: {},
				profile: {}
			}), {
				status: 400,
				headers: {
							"Content-Type": "application/json",
							"Access-Control-Allow-Origin": "*"
				}
			});
		}

		const uuidResponse = await fetch(`https://playerdb.co/api/player/minecraft/` + username);

		if (!uuidResponse.ok) {
			return new Response(JSON.stringify({
				success: false,
				error: "PLAYER_NOT_FOUND",
				player: {},
				profiles: {},
				profile: {}
			}), {
				status: 404,
				headers: {
					"Content-Type": "application/json",
					"Access-Control-Allow-Origin": "*"
				}
			});
		}

		const uuidData = await uuidResponse.json();

		if (!uuidData.success) {
			return new Response(JSON.stringify({
				success: false,
				error: "DATA_CORRUPT",
				player: {},
				profiles: {},
				profile: {}
			}), {
				status: 400,
				headers: {
					"Content-Type": "application/json",
					"Access-Control-Allow-Origin": "*"
				}
			});
		}

		const player = uuidData.data.player;

		if (hypixelRequest === "profiles") {
			const cacheKey = new Request(`https://api.hypixel.net/v2/skyblock/profiles?uuid=${encodeURIComponent(player.raw_id)}`);

			const cache = caches.default;

			const cachedResponse = await cache.match(cacheKey);

			if (cachedResponse) {
				return cachedResponse;
			}

			const response = await fetch(`https://api.hypixel.net/v2/skyblock/profiles?uuid=${encodeURIComponent(player.raw_id)}`, {
				method: "GET",
				headers: {
					"API-Key": env.HYPIXEL_API_KEY,
					"Content-Type": "application/json"
				}
			});

			if (!response.ok) {
				return new Response(JSON.stringify({
					success: false,
					error: "HYPIXEL_API_ERROR",
					player: player,
					profiles: {},
					profile: {}
				}), {
					status: response.status,
					headers: {
						"Content-Type": "application/json",
						"Access-Control-Allow-Origin": "*"
					}
				});
			}

			const profiles = await response.json();

			const result = new Response(JSON.stringify({
				success: true,
				error: "",
				player: player,
				profiles: profiles,
				profile: {}
			}), {
				status: response.status,
				headers: {
					"Content-Type": "application/json",
					"Access-Control-Allow-Origin": "*",
					"Cache-Control": "public, max-age=300"
				}
			});

			ctx.waitUntil(cache.put(cacheKey, result.clone()));

			return result;
		}
		else if (hypixelRequest === "profile" && profile) {
			const cacheKey = new Request(`https://api.hypixel.net/v2/skyblock/profile?profile=${encodeURIComponent(profile)}&player=${player.raw_id}`);

			const cache = caches.default;

			const cachedResponse = await cache.match(cacheKey);

			if (cachedResponse) {
				return cachedResponse;
			}
			
			const response = await fetch(`https://api.hypixel.net/v2/skyblock/profile?profile=${encodeURIComponent(profile)}`, {
				method: "GET",
				headers: {
					"API-Key": env.HYPIXEL_API_KEY,
					"Content-Type": "application/json"
				}
			});

			if (!response.ok) {
				return new Response(JSON.stringify({
					success: false,
					error: "HYPIXEL_API_ERROR",
					player: player,
					profiles: {},
					profile: {}
				}), {
					status: response.status,
					headers: {
						"Content-Type": "application/json",
						"Access-Control-Allow-Origin": "*"
					}
				});
			}

			const skyblockProfile = await response.json();

			const result = new Response(JSON.stringify({
				success: true,
				error: "",
				player: player,
				profiles: {},
				profile: skyblockProfile
			}), {
				status: response.status,
				headers: {
					"Content-Type": "application/json",
					"Access-Control-Allow-Origin": "*",
					"Cache-Control": "public, max-age=300"
				}
			});

			ctx.waitUntil(cache.put(cacheKey, result.clone()));

			return result;
		}
		else {
			return new Response(JSON.stringify({
				success: true,
				error: "",
				player: player,
				profiles: {},
				profile: {}
			}), {
				status: 200,
				headers: {
					"Content-Type": "application/json",
					"Access-Control-Allow-Origin": "*"
				}
			});
		}
	}

export default {
	async fetch(request, env, ctx) {
		try {
			return await handleRequest(request, env, ctx);
		} catch (error) {
			console.error(error);

			return new Response(JSON.stringify({ success: false, error: "INTERNAL_ERROR", player: {}, profiles: {}, profile: {} }), {
				status: 500,
				headers: {
					"Content-Type": "application/json",
					"Access-Control-Allow-Origin": "*"
				}
			});
		}
	}
};
