import "dotenv/config";
import bcrypt from "bcrypt";
import { supabase } from "../db/supabase";
import { encrypt } from "../utils/crypto";

async function seed() {

    const USER_EMAIL = process.env.APP_EMAIL!;
    const USER_PASSWORD = process.env.APP_PASSWORD!;
    const PLC_EMAIL = process.env.EMAIL!;
    const PLC_PASSWORD = process.env.PASSWORD!;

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


    console.log(encrypt(PLC_PASSWORD));


}

seed();