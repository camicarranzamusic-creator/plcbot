import axios from "axios";
import { RoomSong } from "../types/roomSongsInterface";

const processAction = async (token: string, actionId: number) => {
    try {
        await axios.get(
            "https://api.songtools.io/utils/playlisterclub/ProcessPlaylisterActions",
            {
                params: { Id: actionId },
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

        console.log(`⚙️ Action procesada: ${actionId}`);
    } catch (error: any) {
        console.error("❌ Error en processAction", actionId);

        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Data:", error.response.data);
        }

        throw error;
    }
};

export const addRoomSong = async (
    token: string,
    song: RoomSong,
    playlistId: string,
    playlisterId: string
) => {
    try {
        const response = await axios.get(
            "https://api.songtools.io/data/pc/playlists/insertplaylisteractionnew",
            {
                params: {
                    dbartistid: song.dbArtistId,
                    action: "SongAdded",
                    source: 2,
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
                    dbpanelid: -1,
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

        const data = response.data;

        const actionId = data?.[0]?.Id;

        if (actionId) {
            await processAction(token, actionId);
        }

        return data;

    } catch (error: any) {
        console.error("❌ Error en addRoomSong");

        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Data:", error.response.data);
        }

        throw error;
    }
};