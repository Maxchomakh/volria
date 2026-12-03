// Bot Telegram officiel de Volria (VOLRIA) : logique commune + version Cloudflare Workers.
// Fonctions : solde VOLRIA d'une adresse Ethereum + questions fréquentes (FAQ), en français et en anglais.
//
// Sur Cloudflare : colle ce fichier entier dans l'éditeur du Worker, puis ajoute dans Settings > Variables :
//   TELEGRAM_BOT_TOKEN (Secret) = jeton donné par @BotFather
//   MAINNET_RPC_URL    (Secret) = adresse RPC Ethereum (Alchemy), lecture seule
//   WEBHOOK_SECRET     (Secret) = un mot au hasard (lettres, chiffres, _ et -), choisi par toi
// Puis ouvre une fois : https://<ton-worker>.workers.dev/setup?secret=<WEBHOOK_SECRET>
//
// En local, bot/volria-bot.js utilise ce même fichier (npm run bot).
// Le bot ne fait que LIRE la blockchain : il n'a besoin d'aucune clé privée.

const CONTRACT = "0xE22A0D6e66CEe90F3A5c7C2e043781f4B1f1e6da";
const DECIMALS = 18n;
const WEBSITE = "https://volria.online";
const ETHERSCAN = `https://etherscan.io/token/${CONTRACT}`;
const GITHUB = "https://github.com/Maxchomakh/volria";
const X_URL = "https://x.com/volria_fr";
// Comptes officiels : uniquement ceux listés sur https://volria.online
const FACEBOOK = "https://www.facebook.com/profile.php?id=61596749170827";
const ZEALY = "https://zealy.io/cw/volria";

// ---------------------------------------------------------------------------
// Textes (français / anglais)
// ---------------------------------------------------------------------------
export const TEXT = {
  fr: {
    welcome:
      "Bienvenue sur le bot officiel de Volria (VOLRIA) 👋\n\n" +
      "• Envoie une adresse Ethereum (0x...) pour voir son solde VOLRIA.\n" +
      "• Tape /offre pour voir l'offre de VOLRIA.\n" +
      "• Tape /faq pour les questions fréquentes.\n" +
      "• Tape /langue pour changer de langue.\n\n" +
      "⚠️ Ce bot ne t'écrira jamais en premier et ne te demandera jamais ta clé privée ni ta phrase secrète.",
    menuBalance: "💰 Voir un solde",
    menuFaq: "❓ Questions fréquentes",
    menuSupply: "📊 Offre de VOLRIA",
    supply: (current) => `📊 Offre de VOLRIA\n\n• Offre actuelle (jetons existants) : ${current} VOLRIA\n• Offre maximale (fixe, ne peut jamais augmenter) : 1 000 000 000 VOLRIA\n\nVérifier sur Etherscan :\n${ETHERSCAN}`,
    askAddress: "Envoie l'adresse Ethereum à vérifier (elle commence par 0x et fait 42 caractères).",
    badAddress: "Ce n'est pas une adresse Ethereum valide. Elle doit commencer par 0x et contenir 40 caractères (0-9, a-f) après.",
    balance: (addr, amount) => `Solde de ${addr} :\n\n💰 ${amount} VOLRIA\n\nVérifier sur Etherscan :\n${ETHERSCAN}?a=${addr}`,
    rpcError: "Impossible de lire la blockchain pour le moment. Réessaie dans quelques minutes.",
    faqTitle: "Questions fréquentes : choisis une question 👇",
    chooseLang: "Choisis ta langue / Choose your language :",
    langSet: "Langue : français 🇫🇷",
    unknown: "Je n'ai pas compris. Envoie une adresse 0x..., ou tape /faq ou /start.",
    back: "⬅️ Retour aux questions",
  },
  en: {
    welcome:
      "Welcome to the official Volria (VOLRIA) bot 👋\n\n" +
      "• Send an Ethereum address (0x...) to see its VOLRIA balance.\n" +
      "• Type /supply to see the VOLRIA supply.\n" +
      "• Type /faq for frequently asked questions.\n" +
      "• Type /language to change the language.\n\n" +
      "⚠️ This bot will never message you first and will never ask for your private key or secret phrase.",
    menuBalance: "💰 Check a balance",
    menuFaq: "❓ FAQ",
    menuSupply: "📊 VOLRIA supply",
    supply: (current) => `📊 VOLRIA supply\n\n• Current supply (existing tokens): ${current} VOLRIA\n• Maximum supply (fixed, can never increase): 1,000,000,000 VOLRIA\n\nVerify on Etherscan:\n${ETHERSCAN}`,
    askAddress: "Send the Ethereum address to check (it starts with 0x and is 42 characters long).",
    badAddress: "This is not a valid Ethereum address. It must start with 0x followed by 40 characters (0-9, a-f).",
    balance: (addr, amount) => `Balance of ${addr}:\n\n💰 ${amount} VOLRIA\n\nVerify on Etherscan:\n${ETHERSCAN}?a=${addr}`,
    rpcError: "Unable to read the blockchain right now. Please try again in a few minutes.",
    faqTitle: "Frequently asked questions: pick one 👇",
    chooseLang: "Choisis ta langue / Choose your language:",
    langSet: "Language: English 🇬🇧",
    unknown: "I didn't understand. Send a 0x... address, or type /faq or /start.",
    back: "⬅️ Back to questions",
  },
};

export const FAQ = [
  {
    id: "what",
    q: { fr: "Qu'est-ce que Volria ?", en: "What is Volria?" },
    a: {
      fr: "Volria est un projet éducatif et open source qui étudie une blockchain compatible EVM basée sur le DAG, la preuve de travail (PoW) et le cryptage. VOLRIA est le jeton ERC-20 du projet, sur Ethereum.",
      en: "Volria is an educational, open-source project studying an EVM-compatible blockchain based on DAG, Proof-of-Work and encryption. VOLRIA is the project's ERC-20 token on Ethereum.",
    },
  },
  {
    id: "contract",
    q: { fr: "Quelle est l'adresse officielle ?", en: "What is the official address?" },
    a: {
      fr: `Adresse officielle du contrat VOLRIA (Ethereum) :\n${CONTRACT}\n\nTout autre jeton nommé Volria est un faux. Vérifie toujours cette adresse.\n${ETHERSCAN}`,
      en: `Official VOLRIA contract address (Ethereum):\n${CONTRACT}\n\nAny other token named Volria is fake. Always check this address.\n${ETHERSCAN}`,
    },
  },
  {
    id: "supply",
    q: { fr: "Combien de VOLRIA existent ?", en: "How many VOLRIA exist?" },
    a: {
      fr: "L'offre maximale est fixée à 1 000 000 000 VOLRIA et ne pourra jamais être augmentée. Le propriétaire du contrat peut créer des jetons jusqu'à cette limite. Tape /offre pour voir l'offre actuelle en direct.",
      en: "The maximum supply is fixed at 1,000,000,000 VOLRIA and can never be increased. The contract owner can mint tokens up to this limit. Type /supply to see the current supply live.",
    },
  },
  {
    id: "buy",
    q: { fr: "Où acheter VOLRIA ? Quel est son prix ?", en: "Where can I buy VOLRIA? What is the price?" },
    a: {
      fr: "VOLRIA n'est pas en vente et n'est listé sur aucun exchange. Il n'a pas de prix. Le projet ne fait aucune promesse de valeur ni de gain. Si quelqu'un te propose d'acheter du VOLRIA, c'est une arnaque.",
      en: "VOLRIA is not for sale and is not listed on any exchange. It has no price. The project makes no promise of value or returns. If someone offers to sell you VOLRIA, it is a scam.",
    },
  },
  {
    id: "metamask",
    q: { fr: "Comment ajouter VOLRIA à MetaMask ?", en: "How do I add VOLRIA to MetaMask?" },
    a: {
      fr: `1. Ouvre MetaMask sur le réseau Ethereum.\n2. Clique sur « Importer des jetons ».\n3. Colle l'adresse : ${CONTRACT}\n4. Le symbole VOLRIA et 18 décimales s'affichent : valide.\n\nOu utilise le bouton « Add VOLRIA to MetaMask » sur le site : ${WEBSITE}`,
      en: `1. Open MetaMask on the Ethereum network.\n2. Click "Import tokens".\n3. Paste the address: ${CONTRACT}\n4. The VOLRIA symbol and 18 decimals appear: confirm.\n\nOr use the "Add VOLRIA to MetaMask" button on the website: ${WEBSITE}`,
    },
  },
  {
    id: "audit",
    q: { fr: "Le contrat est-il sûr / audité ?", en: "Is the contract safe / audited?" },
    a: {
      fr: "Le code est public et vérifié sur Etherscan, et il est basé sur OpenZeppelin. Mais il n'a pas encore été audité par une entreprise spécialisée. Ne mets jamais en jeu de l'argent que tu ne peux pas perdre.",
      en: "The code is public, verified on Etherscan and based on OpenZeppelin. However, it has not yet been audited by a specialized firm. Never risk money you cannot afford to lose.",
    },
  },
  {
    id: "scam",
    q: { fr: "Comment éviter les arnaques ?", en: "How do I avoid scams?" },
    a: {
      fr: "• L'équipe Volria ne t'écrira jamais en privé en premier.\n• Personne de Volria ne te demandera ta clé privée, ta phrase secrète ou de l'argent.\n• Il n'y a ni prévente, ni airdrop, ni « listing » payant.\n• Vérifie toujours l'adresse officielle du contrat avec /faq.",
      en: "• The Volria team will never message you privately first.\n• Nobody from Volria will ask for your private key, secret phrase or money.\n• There is no presale, no airdrop and no paid \"listing\".\n• Always check the official contract address with /faq.",
    },
  },
  {
    id: "links",
    q: { fr: "Liens officiels", en: "Official links" },
    a: {
      fr: `🌐 Site : ${WEBSITE}\n💻 GitHub : ${GITHUB}\n𝕏 X : ${X_URL}\n📘 Facebook : ${FACEBOOK}\n🎯 Zealy : ${ZEALY}\n🔎 Etherscan : ${ETHERSCAN}`,
      en: `🌐 Website: ${WEBSITE}\n💻 GitHub: ${GITHUB}\n𝕏 X: ${X_URL}\n📘 Facebook: ${FACEBOOK}\n🎯 Zealy: ${ZEALY}\n🔎 Etherscan: ${ETHERSCAN}`,
    },
  },
];

// ---------------------------------------------------------------------------
// Fonctions utiles (testables sans Telegram)
// ---------------------------------------------------------------------------
const ADDRESS_RE = /0x[0-9a-fA-F]{40}/;

export function findAddress(text) {
  const m = (text || "").match(ADDRESS_RE);
  return m ? m[0] : null;
}

export function isAddress(text) {
  return /^0x[0-9a-fA-F]{40}$/.test(text || "");
}

// Formate un montant en unités de base (BigInt, 18 décimales) : 1234500000000000000000n -> "1 234,5" (fr) ou "1,234.5" (en)
export function formatAmount(raw, lang) {
  const base = 10n ** DECIMALS;
  const whole = raw / base;
  const frac = (raw % base).toString().padStart(Number(DECIMALS), "0").slice(0, 4).replace(/0+$/, "");
  const sep = lang === "fr" ? " " : ",";
  const dec = lang === "fr" ? "," : ".";
  const wholeStr = whole.toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  return frac ? `${wholeStr}${dec}${frac}` : wholeStr;
}

export function pickLang(code) {
  return (code || "").toLowerCase().startsWith("fr") ? "fr" : "en";
}

// ---------------------------------------------------------------------------
// Le bot, configuré avec { TELEGRAM_BOT_TOKEN, MAINNET_RPC_URL }
// ---------------------------------------------------------------------------
export function createBot(env) {
  const API = `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}`;
  // shortcut: langue choisie gardée en mémoire ; sur Cloudflare elle peut s'effacer entre deux messages
  // (on retombe alors sur la langue du téléphone). Passer à Workers KV si ça gêne.
  const userLang = new Map();

  async function tg(method, body) {
    const res = await fetch(`${API}/${method}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = await res.json();
    if (!json.ok) throw new Error(`${method}: ${json.description}`);
    return json.result;
  }

  async function ethCall(data) {
    if (!env.MAINNET_RPC_URL) throw new Error("MAINNET_RPC_URL manquant");
    const res = await fetch(env.MAINNET_RPC_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "eth_call", params: [{ to: CONTRACT, data }, "latest"] }),
    });
    const json = await res.json();
    if (json.error || !json.result) throw new Error(json.error ? json.error.message : "réponse vide");
    return BigInt(json.result === "0x" ? 0 : json.result);
  }

  // balanceOf(address) = 0x70a08231 + adresse sur 32 octets ; totalSupply() = 0x18160ddd
  const getVolriaBalance = (address) => ethCall("0x70a08231" + address.toLowerCase().replace("0x", "").padStart(64, "0"));
  const getTotalSupply = () => ethCall("0x18160ddd");

  const langOf = (chatId, from) => userLang.get(chatId) || pickLang(from && from.language_code);

  function mainMenu(lang) {
    const t = TEXT[lang];
    return {
      inline_keyboard: [
        [{ text: t.menuBalance, callback_data: "balance" }],
        [{ text: t.menuSupply, callback_data: "supply" }],
        [{ text: t.menuFaq, callback_data: "faq" }],
        [{ text: "🇫🇷 Français", callback_data: "lang:fr" }, { text: "🇬🇧 English", callback_data: "lang:en" }],
      ],
    };
  }

  const faqMenu = (lang) => ({ inline_keyboard: FAQ.map((f) => [{ text: f.q[lang], callback_data: `faq:${f.id}` }]) });
  const send = (chatId, text, extra = {}) => tg("sendMessage", { chat_id: chatId, text, disable_web_page_preview: true, ...extra });

  async function replyBalance(chatId, lang, address) {
    try {
      const raw = await getVolriaBalance(address);
      await send(chatId, TEXT[lang].balance(address, formatAmount(raw, lang)));
    } catch (err) {
      console.error("Erreur RPC :", err.message);
      await send(chatId, TEXT[lang].rpcError);
    }
  }

  async function replySupply(chatId, lang) {
    try {
      const raw = await getTotalSupply();
      await send(chatId, TEXT[lang].supply(formatAmount(raw, lang)));
    } catch (err) {
      console.error("Erreur RPC :", err.message);
      await send(chatId, TEXT[lang].rpcError);
    }
  }
  async function handleMessage(msg) {
    const chatId = msg.chat.id;
    const text = (msg.text || "").trim();
    const lang = langOf(chatId, msg.from);
    const t = TEXT[lang];
    const command = text.split(/[\s@]/)[0].toLowerCase();

    if (command === "/start" || command === "/menu") return send(chatId, t.welcome, { reply_markup: mainMenu(lang) });
    if (command === "/faq") return send(chatId, t.faqTitle, { reply_markup: faqMenu(lang) });
    if (command === "/supply" || command === "/offre") return replySupply(chatId, lang);
    if (command === "/langue" || command === "/language" || command === "/lang") {
      return send(chatId, t.chooseLang, {
        reply_markup: { inline_keyboard: [[{ text: "🇫🇷 Français", callback_data: "lang:fr" }, { text: "🇬🇧 English", callback_data: "lang:en" }]] },
      });
    }
    if (command === "/balance" || command === "/solde") {
      const addr = findAddress(text);
      if (!addr) return send(chatId, t.askAddress);
      return replyBalance(chatId, lang, addr);
    }

    const addr = findAddress(text);
    if (addr) return replyBalance(chatId, lang, addr);
    if (text.startsWith("0x")) return send(chatId, t.badAddress);
    return send(chatId, t.unknown, { reply_markup: mainMenu(lang) });
  }

  async function handleCallback(cb) {
    const chatId = cb.message.chat.id;
    const data = cb.data || "";
    await tg("answerCallbackQuery", { callback_query_id: cb.id }).catch(() => {});

    if (data.startsWith("lang:")) {
      const lang = data.slice(5) === "fr" ? "fr" : "en";
      userLang.set(chatId, lang);
      await send(chatId, TEXT[lang].langSet);
      return send(chatId, TEXT[lang].welcome, { reply_markup: mainMenu(lang) });
    }

    const lang = langOf(chatId, cb.from);
    const t = TEXT[lang];
    if (data === "balance") return send(chatId, t.askAddress);
    if (data === "supply") return replySupply(chatId, lang);
    if (data === "faq") return send(chatId, t.faqTitle, { reply_markup: faqMenu(lang) });
    if (data.startsWith("faq:")) {
      const item = FAQ.find((f) => f.id === data.slice(4));
      if (item) {
        return send(chatId, `❓ ${item.q[lang]}\n\n${item.a[lang]}`, {
          reply_markup: { inline_keyboard: [[{ text: t.back, callback_data: "faq" }]] },
        });
      }
    }
  }

  async function setCommands() {
    await tg("setMyCommands", {
      commands: [
        { command: "start", description: "Menu / Main menu" },
        { command: "balance", description: "Solde VOLRIA / VOLRIA balance" },
        { command: "supply", description: "Offre de VOLRIA / VOLRIA supply" },
        { command: "faq", description: "Questions fréquentes / FAQ" },
        { command: "language", description: "Langue / Language" },
      ],
    });
  }

  async function handleUpdate(u) {
    if (u.message && u.message.text) return handleMessage(u.message);
    if (u.callback_query) return handleCallback(u.callback_query);
  }

  return { tg, handleUpdate, setCommands };
}

// ---------------------------------------------------------------------------
// Point d'entrée Cloudflare Workers (webhook)
// ---------------------------------------------------------------------------
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const secret = env.WEBHOOK_SECRET;
    if (!secret || !env.TELEGRAM_BOT_TOKEN) return new Response("Variables manquantes", { status: 500 });
    const bot = createBot(env);

    // Réglage unique : relie Telegram à ce Worker. Protégé par le secret.
    if (url.pathname === "/setup") {
      if (url.searchParams.get("secret") !== secret) return new Response("Interdit", { status: 403 });
      await bot.tg("setWebhook", {
        url: `${url.origin}/telegram`,
        secret_token: secret,
        allowed_updates: ["message", "callback_query"],
      });
      await bot.setCommands();
      return new Response("OK : le bot est relié à ce Worker.");
    }

    if (url.pathname === "/telegram" && request.method === "POST") {
      // Seul Telegram connaît ce secret : on refuse tout le reste.
      if (request.headers.get("X-Telegram-Bot-Api-Secret-Token") !== secret) return new Response("Interdit", { status: 403 });
      try {
        await bot.handleUpdate(await request.json());
      } catch (err) {
        console.error("Erreur de traitement :", err.message);
      }
      return new Response("ok"); // toujours 200, sinon Telegram renvoie le même message en boucle
    }

    return new Response("Bot VOLRIA");
  },
};
