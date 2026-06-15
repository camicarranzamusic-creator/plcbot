// src/plc_requests/getQueueToDelete.ts

const BASE_URL =
    "https://api.songtools.io/data/pc/playlists/GetPlaylisterQueue";

export async function getQueueToDelete(token: string) {
    const res = await fetch(BASE_URL, {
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

    const filtered = data.filter((item: any) => {
        const ranking = Number(item.RankingPosition) || 0;

        return (
            item.Status === "Pending" &&
            ranking > 100 &&
            item.Source === 1
        );
    });

    return filtered;
}