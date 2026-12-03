// Bot Telegram officiel de Volria (VOLRIA), version locale (long polling).
// Toute la logique est dans bot/worker.mjs, le même fichier que celui déployé sur Cloudflare Workers.
//
// Lancement : npm run bot
// Variables nécessaires dans .env :
//   TELEGRAM_BOT_TOKEN = jeton donné par @BotFather (SECRET, ne jamais le partager)
//   MAINNET_RPC_URL    = adresse RPC Ethereum (Alchemy), utilisée en lecture seule
//
// Attention : lancer cette version retire le webhook. Si le bot tourne sur Cloudflare,
// rouvre ensuite https://<ton-worker>.workers.dev/setup?secret=... pour le relier à nouveau.

require("dotenv").config();

async function main() {
  const { createBot } = await import("./worker.mjs");
  if (!process.env.TELEGRAM_BOT_TOKEN) {
    console.error("TELEGRAM_BOT_TOKEN manquant dans .env. Crée le bot avec @BotFather puis ajoute le jeton.");
    process.exit(1);
  }
  if (!process.env.MAINNET_RPC_URL) {
    console.error("MAINNET_RPC_URL manquant dans .env (nécessaire pour lire les soldes).");
    process.exit(1);
  }
  const bot = createBot(process.env);
  const me = await bot.tg("getMe", {});
  await bot.tg("deleteWebhook", { drop_pending_updates: false });
  await bot.setCommands();
  console.log(`Bot démarré : @${me.username}. Appuie sur Ctrl+C pour l'arrêter.`);

  let offset = 0;
  for (;;) {
    try {
      const updates = await bot.tg("getUpdates", { offset, timeout: 30, allowed_updates: ["message", "callback_query"] });
      for (const u of updates) {
        offset = u.update_id + 1;
        try {
          await bot.handleUpdate(u);
        } catch (err) {
          console.error("Erreur de traitement :", err.message);
        }
      }
    } catch (err) {
      console.error("Erreur de connexion à Telegram :", err.message);
      await new Promise((r) => setTimeout(r, 5000));
    }
  }
}

main();
