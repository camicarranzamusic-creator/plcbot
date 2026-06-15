import axios from "axios";
import { DiscoverySong } from "../types/songInterface";

type AddSongResponse = {
    Id: number;
    Description: string;
};

export const addSong = async (
    token: string,
    song: DiscoverySong,
    playlistId: string,
    playlisterId: string
) => {
    try {
        // 1️⃣ INSERT SONG
        const response = await axios.get(
            "https://api.songtools.io/data/pc/playlists/insertplaylisteractionnew",
            {
                params: {
                    dbartistid: song.dbArtistId,
                    action: "SongAdded",
                    source: 1,
                    itemsourceid: "null",
                    genre: song.MainGenres,
                    spotifyartistid: song.SpotifyArtistId,
                    spotifysongid: song.SpotifySongId,
                    spotifyplaylisterid: playlisterId,
                    spotifyplaylistid: playlistId,
                    behavior: "Fixed",
                    position: -1,
                    positiondescription: "Top",
                    duration: -1,
                    status: "Execute",
                    statusdescription: "null",
                    overallrating: -1,
                    reviewnotes: "null",
                    dbpanelid: 2,
                    arexempted: -1,
                    emailto: "null",
                    arfrenzycode: "null",
                    discover: 1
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

        const result: AddSongResponse = response.data[0];

        console.log("📦 SONG ADDED:", result);

        const processResponse = await axios.get(
            "https://api.songtools.io/utils/playlisterclub/ProcessPlaylisterActions",
            {
                params: {
                    Id: result.Id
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

        console.log("⚙️ PROCESS RESULT:", processResponse.data);

        return result;
    } catch (error: any) {
        console.error("❌ Error en addSong");

        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Data:", error.response.data);
        }

        throw error;
    }
};