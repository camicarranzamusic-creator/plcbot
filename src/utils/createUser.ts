import { supabase } from "../db/supabase";
import { encrypt } from "./crypto";

async function insert() {
    await supabase.from("plc_sessions").upsert({
        user_id: "alfonso09997",
        email: process.env.EMAIL!,
        password: encrypt(process.env.PASSWORD!),
        token: null
    });

    console.log("✅ sesión creada");
}

insert();