import { supabase } from "../db/supabase";
import { decrypt } from "../utils/crypto";

export async function getUserById(playlisterId: string) {
    const { data, error } = await supabase
        .from("plc_sessions")
        .select("*")
        .eq("playlister_id", playlisterId)
        .single();

    if (error) throw error;

    return {
        ...data,
        password: decrypt(data.password)
    };
}