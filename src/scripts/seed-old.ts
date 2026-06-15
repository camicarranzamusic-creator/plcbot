import "dotenv/config";
import bcrypt from "bcrypt";
import { supabase } from "../db/supabase";
import { encrypt } from "../utils/crypto";

async function seed() {
    console.log("🌱 Iniciando seed...");

    const USER_EMAIL = process.env.APP_EMAIL!;
    const USER_PASSWORD = process.env.APP_PASSWORD!;

    const PLC_EMAIL = process.env.EMAIL!;
    const PLC_PASSWORD = process.env.PASSWORD!;

    const PLAYLISTER_ID = "alfonso09997";
    const PLAYLIST_ID = "1DjgEvOugRx4CcsBtVGdWQ";


    const hashedPassword = await bcrypt.hash(USER_PASSWORD, 10);

    const { data: user, error: userError } = await supabase
        .from("users")
        .upsert({
            email: USER_EMAIL,
            password_hash: hashedPassword
        })
        .select()
        .single();

    if (userError || !user) {
        console.error("❌ Error user:", userError);
        return;
    }

    console.log("✅ User insertado:", user.id);

    const userId = user.id;


    const encryptedPassword = encrypt(PLC_PASSWORD);

    const { error: plcError } = await supabase
        .from("plc_sessions")
        .upsert({
            playlister_id: PLAYLISTER_ID,
            user_id: userId, // 🔥 usamos el UUID real
            email: PLC_EMAIL,
            password: encryptedPassword,
            token: null
        });

    if (plcError) {
        console.error("❌ Error plc_session:", plcError);
        return;
    }

    console.log("✅ PLC session insertada");

    const { error: playlistError } = await supabase
        .from("plc_playlists")
        .upsert({
            playlist_id: PLAYLIST_ID,
            playlister_id: PLAYLISTER_ID,
            genres: ["pop", "rnb"],
            songs: 45
        });

    if (playlistError) {
        console.error("❌ Error playlist:", playlistError);
        return;
    }

    console.log("✅ Playlist insertada");

    console.log("🎉 SEED COMPLETADO");
}

seed();