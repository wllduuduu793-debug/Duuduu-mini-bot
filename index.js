import makeWASocket, { useMultiFileAuthState } from "@adiwajshing/baileys";
import qrcode from "qrcode-terminal";

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState("session");

  const sock = makeWASocket({
    auth: state
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("connection.update", (update) => {
    const { qr } = update;
    if (qr) {
      qrcode.generate(qr, { small: true });
    }
  });

  sock.ev.on("messages.upsert", async (m) => {
    const msg = m.messages[0];
    if (!msg.message) return;

    const text = msg.message.conversation || "";

    if (text === "hi") {
      await sock.sendMessage(msg.key.remoteJid, { text: "Hello 🔥 Levanter working!" });
    }
  });
}

startBot();
