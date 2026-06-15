import { supabase } from "../db/supabase";

export async function getUserFullData(userId: string) {
    const { data, error } = await supabase
        .from("plc_sessions")
        .select(`
            *,
            plc_playlists (*)
        `)
        .eq("user_id", userId);

    if (error) throw error;

    return data;
}