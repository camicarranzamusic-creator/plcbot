import crypto from "crypto";

const SECRET = process.env.SECRET_KEY!;

const KEY = crypto.createHash("sha256").update(SECRET).digest();

export function encrypt(text: string) {
    const iv = crypto.randomBytes(16);

    const cipher = crypto.createCipheriv(
        "aes-256-ctr",
        KEY,
        iv
    );

    const encrypted = Buffer.concat([
        cipher.update(text),
        cipher.final()
    ]);

    return iv.toString("hex") + ":" + encrypted.toString("hex");
}

export function decrypt(data: string) {
    const [ivHex, contentHex] = data.split(":");

    const decipher = crypto.createDecipheriv(
        "aes-256-ctr",
        KEY,
        Buffer.from(ivHex, "hex")
    );

    const decrypted = Buffer.concat([
        decipher.update(Buffer.from(contentHex, "hex")),
        decipher.final()
    ]);

    return decrypted.toString();
}