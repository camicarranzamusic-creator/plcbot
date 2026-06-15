import axios from "axios";

export async function deleteSong(token: string, actionId: number) {
    const res = await axios.get(
        `https://api.songtools.io/data/pc/playlists/DeletePlaylisterAction?actionid=${actionId}`,
        {
            headers: {
                "x-auth-token": token,
                "x-app-key": "7945643DACBA4335B27300796E8C392A",
                "origin": "https://www.songtools.io",
                "referer": "https://www.songtools.io/",
            },
        }
    );

    return res.data;
}