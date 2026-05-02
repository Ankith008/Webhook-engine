const { events } = require("../store/eventStore");
const { processEvent } = require("../services/deliveryService");

const SECRET = process.env.SECRET_KEY;

setInterval(() => {
  const now = Date.now();

  events.forEach((event) => {
    if (event.status === "pending" && event.next_retry_at <= now) {
      processEvent(event, SECRET);
    }
  });
}, 1000);
