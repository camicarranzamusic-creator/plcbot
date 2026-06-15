import { supabase } from "../db/supabase";
import { getUserById } from "./userService";
import { getTokenWithPuppeteer } from "../puppeteer/login";

export async function getValidToken(playlisterId: string, force = false) {

    // 🟢 1. intentar DB si NO forzamos refresh
    if (!force) {
        const { data } = await supabase
            .from("plc_sessions")
            .select("token")
            .eq("playlister_id", playlisterId)
            .single();

        if (data?.token) {
            console.log("📦 Token desde DB");
            return data.token;
        }
    }

    // 🔴 2. SOLO si no hay token o forzado → puppeteer
    console.log("🤖 Generando token con Puppeteer...");

    const user = await getUserById(playlisterId);

    const token = await getTokenWithPuppeteer(
        user.email,
        user.password
    );

    if (!token) throw new Error("No se pudo generar token");

    // 💾 3. actualizar DB
    const { data, error } = await supabase
        .from("plc_sessions")
        .update({
            token,
        })
        .eq("playlister_id", playlisterId);

    console.log("UPDATE RESULT:", { data, error });

    if (error) throw error;

    return token;
}