import "dotenv/config";
import { getValidToken } from "./services/getValidToken";
import { getBarProgress } from "./plc_requests/getBarProgress";
import { getQueue } from "./plc_requests/getQueue";
import { deleteSong } from "./plc_requests/deleteSongs";
import { loginUser } from "./services/loginUser";
import { getUserFullData } from "./services/getUserFullData";
import { PlcSession, UserFullData } from "./types/db";
import { getDiscoverySection } from "./plc_requests/obtenerDiscoverySection";
import { DiscoverySong } from './types/songInterface';
import { addSong } from "./plc_requests/addSong";
import { getRoomSection } from "./plc_requests/obtenerRoomsSection";
import { RoomSong } from "./types/roomSongsInterface";
import { addRoomSong } from "./plc_requests/addRoomSong";
import { countQueue } from "./utils/countQueue";
import { sendTelegram } from "./telegram/sendTelegram";
import { getQueueToDelete } from "./plc_requests/getQueueToDelete";

const sleep = (ms: number) =>
    new Promise(resolve => setTimeout(resolve, ms));


async function main() {

    // 1. OBTENEMOS EL USUARIO SI EL MAIL Y CONTRASEÑA ES VALIDO Y TAMBIEN LOS VINCULADOS A ESE PLC_SESSIONS  Y PLAYLISTS DE ESE ESE USUARIO.

    try {
        // 🔐 login
        const email = process.env.APP_EMAIL!;
        const password = process.env.APP_PASSWORD!;

        const user = await loginUser(email, password);

        console.log("✅ USER LOGUEADO:", user.id);

        // 📦 traer todo


        const data = await getUserFullData(user.id) as PlcSession[];
        console.log("📦 DATA CARGADA OK");


        console.log("DATA COMPLETA:", data);
        console.log("IS ARRAY:", Array.isArray(data));

        for (const session of data) {


            console.log(`\n🚀 SESSION: ${session.playlister_id}`);
            // 1. token inicial (DB)


            let token = await getValidToken(session.playlister_id);

            // 2. primera request
            let bar;

            try {
                bar = await getBarProgress(token);

            } catch (err: any) {

                console.log("⚠️ Token inválido → regenerando...");

                // 3. regenerar SOLO aquí
                token = await getValidToken(session.playlister_id, true);

                // 4. reintento único
                bar = await getBarProgress(token);
            }


            //PONER ESTAS LINEAS DE CODIGO
            if (!session.isActive) {

                console.log(
                    `⏭️ Session ${session.playlister_id} desactivada`
                );

                continue;
            }


            if (bar.WeekDiscoverEarnings < bar.LargestPossiblePayment) {
                console.log("🚀 ESTOY AQUI!! Y TENGO QUE HACER LA DISCOVER SECTION!!");

                // 1 ELIMINAR TODAS LAS CANCIONES DE LA QUEUE ASIGNADAS

                //GETPLAYLISTARWEEKDETAILS OBTENER TODAS LAS IDS

                for (const playlist of (session as any).plc_playlists ?? []) {


                    //ELIMINAR CANCIONES DE LA COLA QUE TENGAN MENOS DE RANKING 100

                    /*
                    const queue = await getQueueToDelete(token);
                    console.log("🚀 ESTOY AQUI!! y LA COLA ES NUEVA!!!!");
                    const ids = queue.map((item: any) => item.Id);

                    for (const id of ids) {
                        try {
                            await deleteSong(token, id);
                            console.log("🗑 deleted:", id);
                        } catch (err) {
                            console.log("❌ delete error:", id);
                        }
                        await sleep(2000)
                    }
                    */

                    // AHORA OBTENGO LAS CANCIONES DEL DISCOVERY SECTION Y LAS FILTRO POR GENEROS DE LA PLAYLIST

                    const genres = playlist.genres || [];
                    const desiredSongs = playlist.songs || 10;

                    const songs = await getDiscoverySection(
                        token,
                        genres,
                        desiredSongs
                    );

                    //TENGO QUE METER CADA UNA DE LAS CANCIONES HACIENDO LA PETICION EXACTA

                    for (const song of (songs as DiscoverySong[])) {
                        try {
                            console.log(`🎧 Procesando canción: ${song.SongName}`);

                            const result = await addSong(
                                token,
                                song,
                                playlist.playlist_id,
                                session.playlister_id
                            );

                            console.log(`✅ OK añadida: ${song.SongName} → ID:`, result.Id);

                            // ⏱️ delay entre requests (2.3s)
                            await sleep(2000);

                        } catch (err: any) {
                            console.log(`❌ Error con canción: ${song.SongName}`);
                            console.error(err?.message);

                            await sleep(2000);
                        }
                    }
                }

            } else {
                console.log("DISCOVERY SECTION COMPLETED! ");

            }


            //HACER ROOMS PILLAR LAS ROOMS POR GENERO Y AGRUPAR EN ARRAY Y METER LAS CANCIONES DESEADAS. 

            //1 COMPROBAR LA BARRA DE ROOMS SI COMPLETED , NO HACER.
            if (bar.WeekRoomsEarnings < bar.LargestPossiblePayment) {

                for (const playlist of (session as any).plc_playlists ?? []) {

                    // AHORA OBTENGO LAS CANCIONES DE LAS ROOMS DE LA PLAYLIST ROOM GENRE

                    const genres = playlist.room_genres || [];
                    const desiredSongs = playlist.songs || 10;

                    const roomSongs = await getRoomSection(
                        token,
                        genres,
                        desiredSongs
                    );
                    //TENGO QUE METER CADA UNA DE LAS CANCIONES HACIENDO LA PETICION EXACTA

                    for (const song of (roomSongs as RoomSong[])) {
                        try {
                            console.log(`🎧 Procesando canción: ${song.SongName}`);

                            //AÑADIR SOOM SONG

                            await addRoomSong(
                                token,
                                song,
                                playlist.playlist_id,
                                session.playlister_id
                            );

                            await sleep(2000);

                        } catch (err: any) {
                            console.log(`❌ Error con canción: ${song.SongName}`);
                            console.error(err?.message);

                            await sleep(2300);
                        }
                    }
                }

            }

            // RESUMEN A TELEGRAM BOT - 3:00 AM
            let message = `📊 <b>RESUMEN DIARIO BOT</b>\n\n`;
            const playlisterId = session.session_name;
            message += `━━━━━━━━━━━━━━━━━━\n`;
            message += `🎧 <b>CUENTA:</b> ${playlisterId}\n`;
            message += `━━━━━━━━━━━━━━━━━━\n\n`;

            message += `💰 <b>GANANCIAS</b>\n`;
            message += `• Normales: ${bar.WeekDiscoverEarnings}$\n`;
            message += `• Rooms: ${bar.WeekRoomsEarnings}$\n\n`;

            message += `📦 <b>Canciones en cola:</b>\n`;



            for (const playlist of (session as any).plc_playlists ?? []) {

                const playlistId = playlist.playlist_id;
                const playlistName = playlist.playlist_name;

                const queue = await getQueue(token, playlistId);

                const { rooms, discover } = countQueue(queue);

                message += `🎵 Playlist: ${playlistName}\n\n`;
                message += `   🔵 Normales: ${discover}\n\n`;
                message += `   🟣 Rooms: ${rooms}\n\n`;
            }

            message += `\n\n`;

            await sendTelegram(message);

        }

    } catch (err) {
        console.error("❌ ERROR:", err);
    }

    //TODO REGISTRAR EN DB QUE CANCIONES SE ESTAN METIENDO Y ASIGNARLAS A UNA PLAYLIST PARA BORRARLAS CADA X TIEMPO 


}


main().catch(console.error);