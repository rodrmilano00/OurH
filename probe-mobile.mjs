// Sonda CDP: emula un móvil real, abre #mes-3, toca "Leer más",
// reporta errores de consola y guarda screenshots.
import { writeFileSync } from "node:fs";

const list = await (await fetch("http://localhost:9223/json")).json();
const page = list.find(
  (t) => t.type === "page" && !t.url.startsWith("edge://")
);
if (!page) {
  console.log("no page target");
  process.exit(1);
}

const ws = new WebSocket(page.webSocketDebuggerUrl);
let id = 0;
const pend = new Map();
const send = (method, params = {}) =>
  new Promise((res) => {
    const mid = ++id;
    pend.set(mid, res);
    ws.send(JSON.stringify({ id: mid, method, params }));
  });

const events = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pend.has(m.id)) {
    pend.get(m.id)(m.result);
    pend.delete(m.id);
  } else if (m.method) {
    events.push(m);
  }
};
await new Promise((r) => (ws.onopen = r));

await send("Page.enable");
await send("Runtime.enable");
await send("Log.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: 390,
  height: 844,
  deviceScaleFactor: 3,
  mobile: true,
});
await send("Emulation.setUserAgentOverride", {
  userAgent:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
});
await send("Emulation.setTouchEmulationEnabled", { enabled: true });

await send("Network.setCacheDisabled", { cacheDisabled: true });
  await send("Page.navigate", { url: "http://localhost:4174/OurH/?f=12663#mes-3" });
await new Promise((r) => setTimeout(r, 3500));

const evalJs = async (expr) =>
  (
    await send("Runtime.evaluate", {
      expression: expr,
      returnByValue: true,
      awaitPromise: true,
    })
  ).result;

const shot = async (name) => {
  const { data } = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${process.env.TEMP}/${name}`, Buffer.from(data, "base64"));
};

console.log("=== ESTADO SMITHS (móvil 390px) ===");
console.log(
  "url:",
  JSON.stringify((await evalJs("location.href")).value)
);
const estado = await evalJs(`(() => {
  const view = document.querySelector('#view-month');
  const month = document.querySelector('.month');
  return JSON.stringify({
    dataView: document.body.getAttribute('data-view'),
    bodyTheme: document.body.getAttribute('data-theme'),
    monthClass: month ? month.className : 'NO MONTH',
    letter: !!document.querySelector('.letter'),
    letterPs: document.querySelectorAll('.letter__body p').length,
    revealcta: !!document.querySelector('.revealcta'),
    btn: !!document.querySelector('.revealcta__btn'),
    letterMore: !!document.querySelector('.letter__more'),
    locked: !!document.querySelector('.month__locked, .locked, [class*="lock"]'),
  });
})()`);
console.log("estado:", estado.value);
const btn = await evalJs(
  `(() => { const b = document.querySelector('.revealcta__btn'); return b ? b.textContent.trim() + '|visible=' + (b.getBoundingClientRect().width > 0) : 'NO HAY BOTON'; })()`
);
console.log("boton leer mas:", btn.value);
await shot("smiths-mobile.png");

// Toca Leer más
await evalJs(
  `(() => { const b = document.querySelector('.revealcta__btn'); if (b) b.click(); return 'clicked'; })()`
);
await new Promise((r) => setTimeout(r, 1500));

console.log("=== TRAS LEER MÁS (azul) ===");
const azulState = await evalJs(`(() => {
  const f = document.querySelector('.field');
  const v = document.querySelector('.field video');
  const month = document.querySelector('.month');
  const view = document.querySelector('#view-month');
  const body = document.body.getAttribute('data-theme');
  const letter = document.querySelector('.letter__body');
  return JSON.stringify({
    bodyTheme: body,
    viewClass: view ? view.className : 'NO VIEW',
    monthClass: month ? month.className : 'NO MONTH',
    field: !!f,
    video: v ? { paused: v.paused, readyState: v.readyState, w: v.getBoundingClientRect().width, h: v.getBoundingClientRect().height, display: getComputedStyle(v).display, vis: getComputedStyle(v).visibility } : 'NO VIDEO',
    letterW: letter ? Math.round(letter.getBoundingClientRect().width) : 0,
    letterH: letter ? Math.round(letter.getBoundingClientRect().height) : 0,
    scrollW: document.documentElement.scrollWidth,
    innerW: innerWidth,
  });
})()`);
console.log("estado azul:", azulState.value);
await shot("azul-mobile.png");

// Errores de consola
console.log("=== CONSOLA ===");
for (const ev of events) {
  if (ev.method === "Runtime.exceptionThrown") {
    console.log(
      "EXCEPCION:",
      JSON.stringify(ev.params.exceptionDetails).slice(0, 600)
    );
  }
  if (ev.method === "Log.entryAdded" && ev.params.entry.level === "error") {
    console.log("LOG ERROR:", ev.params.entry.text.slice(0, 300));
  }
  if (ev.method === "Runtime.consoleAPICalled" && ev.params.type === "error") {
    console.log(
      "CONSOLE.ERROR:",
      ev.params.args.map((a) => a.value || a.description).join(" ").slice(0, 300)
    );
  }
}
ws.close();
process.exit(0);
