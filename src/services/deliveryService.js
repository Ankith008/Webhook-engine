const axios = require("axios");
const { generateSignature } = require("../utils/hmac");

const RETRY_DELAYS = [0, 30 * 1000, 5 * 60 * 1000, 30 * 60 * 1000];

async function processEvent(event, secret) {
  console.log(`Processing event ${event.id}`);
  try {
    const signature = generateSignature(event.payload, secret);

    const response = await axios.post(event.webhook_url, event.payload, {
      headers: {
        "X-Webhook-Signature": signature,
      },
      timeout: 5000,
    });

    if (response.status >= 200 && response.status < 300) {
      event.status = "delivered";
      event.attempts.push({
        attempted_at: new Date(),
        http_status: response.status,
        outcome: "success",
      });
      return;
    }

    throw new Error("Non-2xx");
  } catch (err) {
    event.attempts.push({
      attempted_at: new Date(),
      http_status: err.response?.status || null,
      outcome: "failed",
    });

    event.retry_count++;

    if (event.retry_count >= 3) {
      event.status = "dead";
    } else {
      event.next_retry_at = Date.now() + RETRY_DELAYS[event.retry_count];
    }
  }
}

module.exports = { processEvent };
