// Vérification rapide du Worker sans réseau : node --test bot/
import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { formatAmount, findAddress } from "./worker.mjs";

const env = { TELEGRAM_BOT_TOKEN: "t", MAINNET_RPC_URL: "https://rpc", WEBHOOK_SECRET: "s3cret" };
const calls = [];
globalThis.fetch = async (url, init) => {
  const body = JSON.parse(init.body);
  calls.push({ url: String(url), body });
  if (url === "https://rpc") return Response.json({ result: "0x" + (1234n * 10n ** 18n).toString(16) });
  return Response.json({ ok: true, result: {} });
};
const post = (path, body, secret) =>
  worker.fetch(new Request(`https://bot.workers.dev${path}`, {
    method: "POST", body: JSON.stringify(body),
    headers: secret ? { "X-Telegram-Bot-Api-Secret-Token": secret } : {},
  }), env);

test("helpers", () => {
  assert.equal(formatAmount(1234500000000000000000n, "fr"), "1\u202f234,5");
  assert.equal(findAddress("x 0x" + "a".repeat(40)), "0x" + "a".repeat(40));
});

test("webhook refuse sans le bon secret", async () => {
  assert.equal((await post("/telegram", {}, null)).status, 403);
  assert.equal((await post("/telegram", {}, "faux")).status, 403);
  assert.equal((await worker.fetch(new Request("https://bot.workers.dev/setup?secret=faux"), env)).status, 403);
});

test("adresse -> solde envoyé", async () => {
  calls.length = 0;
  const addr = "0x" + "b".repeat(40);
  const res = await post("/telegram", { update_id: 1, message: { chat: { id: 7 }, from: { language_code: "fr" }, text: addr } }, "s3cret");
  assert.equal(res.status, 200);
  const sent = calls.find((c) => c.url.endsWith("/sendMessage"));
  assert.match(sent.body.text, /1\u202f234 VOLRIA/);
});

test("setup relie le webhook avec le secret", async () => {
  calls.length = 0;
  const res = await worker.fetch(new Request("https://bot.workers.dev/setup?secret=s3cret"), env);
  assert.equal(res.status, 200);
  const hook = calls.find((c) => c.url.endsWith("/setWebhook"));
  assert.equal(hook.body.url, "https://bot.workers.dev/telegram");
  assert.equal(hook.body.secret_token, "s3cret");
});
