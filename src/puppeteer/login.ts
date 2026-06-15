import puppeteer from "puppeteer";

const sleep = (ms: number) =>
    new Promise(r => setTimeout(r, ms));

export async function getTokenWithPuppeteer(email: string, password: string) {

    const browser = await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"]
    });

    const page = await browser.newPage();

    let token: string | null = null;

    page.on("request", (req) => {
        const h = req.headers();
        if (h["x-auth-token"]) {
            token = h["x-auth-token"];
        }
    });

    await page.goto("https://www.songtools.io", {
        waitUntil: "domcontentloaded"
    });

    console.log("🌐 Página cargada");

    // 🟡 abrir login
    await page.waitForSelector("#uix-auth-login", { visible: true });
    await page.click("#uix-auth-login");

    console.log("🪟 Modal abierto");

    // 🟡 esperar iframe REALMENTE cargado
    await page.waitForSelector("#authFrame", { visible: true });

    const frameHandle = await page.$("#authFrame");
    const frame = await frameHandle?.contentFrame();

    if (!frame) throw new Error("Iframe no accesible");

    console.log("📦 iframe listo");

    // 🔥 CLAVE: esperar DOM interno real
    await frame.waitForFunction(() => {
        return document.querySelector("#floatingInput1");
    }, { timeout: 20000 });

    await frame.waitForSelector("#floatingInput1", { visible: true });
    await frame.waitForSelector("#floatingInput2", { visible: true });

    console.log("⌨️ Inputs detectados");

    await frame.type("#floatingInput1", email, { delay: 50 });
    await frame.type("#floatingInput2", password, { delay: 50 });

    console.log("✍️ credenciales escritas");

    await frame.click("button.btn.btn-primary");

    console.log("🚀 login enviado");

    // 🔥 esperar requests de auth
    await sleep(8000);

    await browser.close();

    return token;
}