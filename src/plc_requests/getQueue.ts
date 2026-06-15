// src/plc_requests/getQueue.ts

const BASE_URL =
    "https://api.songtools.io/data/pc/playlists/getplaylistarweekdetails";

export async function getQueue(
    token: string,
    spotifyPlaylistId: string,
    recent: number = 12
) {
    const url = `${BASE_URL}?spotifyplaylistid=${spotifyPlaylistId}&recent=${recent}`;

    const res = await fetch(url, {
        method: "GET",
        headers: {
            "x-auth-token": token,
            "x-app-key": "7945643DACBA4335B27300796E8C392A",
            "origin": "https://www.songtools.io",
            "referer": "https://www.songtools.io/",
            "user-agent":
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/147.0.0.0 Safari/537.36",
            "accept": "*/*"
        }
    });

    if (res.status === 401 || res.status === 403) {
        throw new Error("TOKEN_INVALID");
    }

    if (!res.ok) {
        throw new Error(`API_ERROR_${res.status}`);
    }

    const data = await res.json();

    const pendingSongs = data.filter(
        (song: any) => song.EngagementStatus === "Pending"
    );

    return pendingSongs;


}