import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

function readEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  return Object.fromEntries(
    fs.readFileSync(filePath, "utf8")
      .split(/\r?\n/)
      .filter((line) => line && !line.trimStart().startsWith("#") && line.includes("="))
      .map((line) => {
        const separator = line.indexOf("=");
        return [line.slice(0, separator).trim(), line.slice(separator + 1).trim().replace(/^['"]|['"]$/g, "")];
      })
  );
}

const localEnv = readEnvFile(path.resolve(process.cwd(), ".env.local"));
const token = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN || localEnv.NEXT_PUBLIC_MIXPANEL_TOKEN;
const catalogSource = fs.readFileSync(path.resolve(process.cwd(), "src/analytics/events.js"), "utf8");
const eventsBlock = catalogSource.match(/export const EVENTS = Object\.freeze\(\{([\s\S]*?)\}\);/)?.[1] || "";
const eventNames = [...eventsBlock.matchAll(/:\s*"([^"]+)"/g)].map((match) => match[1]);

if (!token) {
  throw new Error("NEXT_PUBLIC_MIXPANEL_TOKEN is not configured.");
}
if (eventNames.length === 0) {
  throw new Error("No Mixpanel events were found in src/analytics/events.js.");
}

const timestamp = Math.floor(Date.now() / 1000);
const batchId = crypto.randomUUID();
const payload = eventNames.map((event, index) => ({
  event,
  properties: {
    token,
    distinct_id: "werbens-instrumentation-verification",
    $insert_id: crypto.randomUUID(),
    time: timestamp + index,
    app: "Werbens",
    environment: "verification",
    source: "integration_test",
    test_event: true,
    verification_batch_id: batchId,
  },
}));

const response = await fetch("https://api.mixpanel.com/track?verbose=1&ip=1", {
  method: "POST",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  body: JSON.stringify(payload),
});
const result = await response.json();

if (!response.ok || result.status !== 1) {
  throw new Error(`Mixpanel rejected the verification batch: ${JSON.stringify(result)}`);
}

console.log(`Mixpanel accepted ${eventNames.length} events. Batch: ${batchId}`);
