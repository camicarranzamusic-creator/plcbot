import { getValidToken } from "../services/getValidToken";

const URL =
    "https://api.songtools.io/data/pc/playlists/getplaylisterweekoverview";

export async function getBarProgress(token: string) {

    const res = await fetch(URL, {
        method: "GET",
        headers: {
            "x-auth-token": token,
            "x-app-key": "7945643DACBA4335B27300796E8C392A",
            "origin": "https://www.songtools.io",
            "referer": "https://www.songtools.io/",
            "user-agent": "Mozilla/5.0"
        }
    });

    if (res.status === 401 || res.status === 403) {
        throw new Error("TOKEN_INVALID");
    }

    if (!res.ok) {
        throw new Error(`API_ERROR_${res.status}`);
    }

    const data = await res.json();
    return data[0];
}
