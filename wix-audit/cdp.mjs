// cdp.mjs — minimal Chrome DevTools Protocol client for the LSR Wix audit.
// READ-ONLY by policy: only navigates, evaluates JS for reading, screenshots.
//
// Usage:
//   node cdp.mjs list
//   node cdp.mjs open <url>
//   node cdp.mjs close <targetId>
//   node cdp.mjs nav <targetId> <url> [waitMs]
//   node cdp.mjs eval <targetId> <jsExpression>
//   node cdp.mjs shot <targetId> <outFile>
//
const CDP = "http://127.0.0.1:9222";

async function http(path, method = "GET") {
  const r = await fetch(CDP + path, { method });
  return r.json();
}

function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let id = 0;
    const pending = new Map();
    const listeners = [];
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { resolve: res, reject: rej } = pending.get(msg.id);
        pending.delete(msg.id);
        msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
      } else if (msg.method) {
        listeners.forEach((l) => l(msg));
      }
    };
    ws.onerror = (e) => reject(new Error("ws error"));
    ws.onopen = () => {
      resolve({
        send(method, params = {}) {
          return new Promise((res, rej) => {
            const mid = ++id;
            const timer = setTimeout(() => {
              if (pending.has(mid)) {
                pending.delete(mid);
                rej(new Error(`timeout: ${method}`));
              }
            }, 90000);
            timer.unref && timer.unref();
            pending.set(mid, {
              resolve: (v) => {
                clearTimeout(timer);
                res(v);
              },
              reject: (e) => {
                clearTimeout(timer);
                rej(e);
              },
            });
            ws.send(JSON.stringify({ id: mid, method, params }));
          });
        },
        onEvent(fn) {
          listeners.push(fn);
        },
        close() {
          ws.close();
        },
      });
    };
  });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const [cmd, a1, a2, a3] = process.argv.slice(2);

  if (cmd === "list") {
    const targets = await http("/json");
    for (const t of targets) console.log(`${t.id}  ${t.type}  ${t.title.slice(0, 60)}  ${t.url.slice(0, 100)}`);
    return;
  }

  if (cmd === "open") {
    const t = await http(`/json/new?${new URLSearchParams({ url: a1 })}`, "PUT");
    console.log(t.id);
    return;
  }

  if (cmd === "close") {
    await fetch(CDP + `/json/close/${a1}`);
    console.log("closed");
    return;
  }

  const targets = await http("/json");
  const target = targets.find((t) => t.id === a1);
  if (!target) {
    console.error("target not found:", a1);
    process.exit(1);
  }
  const cdp = await connect(target.webSocketDebuggerUrl);

  if (cmd === "nav") {
    const wait = Number(a3) || 8000;
    await cdp.send("Page.enable");
    await cdp.send("Page.navigate", { url: a2 });
    await sleep(wait);
    const title = await cdp.send("Runtime.evaluate", { expression: "document.title + ' | ' + location.href" });
    console.log(title.result.value);
  } else if (cmd === "eval") {
    const res = await cdp.send("Runtime.evaluate", {
      expression: a2,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      console.error("JS exception:", JSON.stringify(res.exceptionDetails, null, 2).slice(0, 2000));
      process.exit(1);
    }
    const v = res.result.value;
    console.log(typeof v === "string" ? v : JSON.stringify(v, null, 2));
  } else if (cmd === "shot") {
    await cdp.send("Page.enable");
    const { data } = await cdp.send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: true,
    });
    const fs = await import("node:fs");
    fs.writeFileSync(a2, Buffer.from(data, "base64"));
    console.log("saved", a2);
  } else {
    console.error("unknown command");
    process.exit(1);
  }
  cdp.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
