import { supabase } from "../db/supabase";
import bcrypt from "bcrypt";

export async function loginUser(email: string, password: string) {
    const { data: user, error } = await supabase
        .from("users")
        .select("*")
        .eq("email", email)
        .single();

    if (error || !user) {
        throw new Error("Usuario no encontrado");
    }

    const isValid = await bcrypt.compare(password, user.password_hash);

    if (!isValid) {
        throw new Error("Contraseña incorrecta");
    }

    return user;
}