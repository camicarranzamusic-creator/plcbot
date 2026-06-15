import axios from "axios";
import { RoomSong } from "../types/roomSongsInterface";

export const getRoomSection = async (
    token: string,
    roomGenres: string[],
    desiredSongs: number
) => {
    try {
        let allSongs: RoomSong[] = [];

        for (const genre of roomGenres) {

            const response = await axios.get(
                "https://api.songtools.io/data/pc/playlists/getroompromotions-v2",
                {
                    params: {
                        name: genre.toLowerCase(),
                        count: 50
                    },
                    headers: {
                        accept: "*/*",
                        "content-type": "application/json",
                        "x-app-key": "7945643DACBA4335B27300796E8C392A",
                        "x-auth-token": token,

                        origin: "https://www.songtools.io",
                        referer: "https://www.songtools.io/"
                    }
                }
            );

            const data = response.data;

            if (Array.isArray(data)) {
                allSongs.push(...data);
            }
        }

        console.log(`📦 TOTAL SONGS ACUMULADAS: ${allSongs.length}`);

        const sorted = allSongs.sort((a, b) => a.Momentum - b.Momentum);

        const selected = sorted.slice(0, desiredSongs);

        console.log(`🎧 SELECCIONADAS (MENOR MOMENTUM): ${selected.length}`);

        return selected;

    } catch (error: any) {
        console.error("❌ Error en getRoomSection");

        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Data:", error.response.data);
        }

        throw error;
    }
};