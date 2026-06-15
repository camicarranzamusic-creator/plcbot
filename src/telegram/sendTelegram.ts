import axios from "axios";

export async function sendTelegram(message: string) {
    try {
        console.log("📤 ENVIANDO A TELEGRAM...");

        const res = await axios.post(
            `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
            {
                chat_id: process.env.TELEGRAM_CHAT_ID,
                text: message,
                parse_mode: "HTML"
            }
        );

        console.log("✅ TELEGRAM OK: MENSAJE ENVIADO");
        return res.data;

    } catch (err: any) {
        console.error("❌ ERROR TELEGRAM:", err?.response?.data || err.message);
        throw err;
    }
}