import puppeteer from "puppeteer";
import "dotenv/config";
import { getDiscoverySection } from "./plc_requests/obtenerDiscoverySection";

const EMAIL = process.env.EMAIL!;
const PASSWORD = process.env.PASSWORD!;

const sleep = (ms: number) =>
    new Promise(resolve => setTimeout(resolve, ms));

async function main() {
    const browser = await puppeteer.launch({
        headless: true, // pon true cuando funcione bien
        args: ["--no-sandbox", "--disable-setuid-sandbox"]
    });

    const page = await browser.newPage();

    let token: string | null = null;

    // 🔥 Captura de token desde headers
    page.on("request", (req) => {
        const headers = req.headers();

        if (headers["x-auth-token"]) {
            token = headers["x-auth-token"];
            console.log("🔥 TOKEN CAPTURADO:", token);
        }
    });

    // 🌐 abrir web
    await page.goto("https://www.songtools.io", {
        waitUntil: "networkidle2"
    });

    console.log("🌐 Web abierta");

    // 🪟 abrir modal login
    await page.waitForSelector("#uix-auth-login", { visible: true });
    await page.click("#uix-auth-login");

    console.log("🪟 Modal abierto");

    // ⏳ esperar render del iframe
    await sleep(3000);

    // 🚀 obtener iframe por ID
    const frameHandle = await page.$("#authFrame");

    if (!frameHandle) {
        console.log("❌ No se encontró el iframe authFrame");
        return;
    }

    const frame = await frameHandle.contentFrame();

    if (!frame) {
        console.log("❌ No se pudo acceder al contenido del iframe");
        return;
    }

    console.log("📦 Iframe authFrame detectado");

    // ⌨️ esperar inputs dentro del iframe
    await frame.waitForSelector("#floatingInput1", { visible: true, timeout: 20000 });
    await frame.waitForSelector("#floatingInput2", { visible: true, timeout: 20000 });

    // 🧹 limpiar inputs
    await frame.evaluate(() => {
        (document.querySelector("#floatingInput1") as HTMLInputElement).value = "";
        (document.querySelector("#floatingInput2") as HTMLInputElement).value = "";
    });

    // ✍️ escribir credenciales
    await frame.type("#floatingInput1", EMAIL, { delay: 50 });
    await frame.type("#floatingInput2", PASSWORD, { delay: 50 });

    console.log("⌨️ Credenciales escritas");

    // Login del Modal de logeo.
    await frame.evaluate(() => {
        const btns = Array.from(document.querySelectorAll("button.btn.btn-primary"));
        const btn = btns.find(b => (b as HTMLElement).innerText.trim().length > 0);
        (btn as HTMLElement)?.click();
    });

    console.log("🚀 Login enviado");

    // ⏳ esperar navegación
    await page.waitForNavigation({ waitUntil: "networkidle2" });

    console.log("🔄 URL:", page.url());

    // ⏳ esperar requests posteriores
    await sleep(8000);

    if (token) {
        console.log("🎯 TOKEN FINAL:");
        console.log(token);

        try {
            const data = await getDiscoverySection(token);

            console.log("✅ RESPUESTA API:");
            console.log(data); // 🔥 aquí imprimes TODO

            // opcional: solo parte
            // console.log(data.slice(0, 5));

        } catch (err) {
            console.error("❌ Error llamando a la API", err);
        }


    } else {
        console.log("⚠️ No se capturó token todavía");
        console.log("👉 probablemente se genera después en /discover");
    }

    await browser.close();



}

main().catch(console.error);


