const express = require("express");
const router = express.Router();
const { events } = require("../store/eventStore");
const crypto = require("crypto");

// Create event
router.post("/", (req, res) => {
  const { type, payload, webhook_url } = req.body;

  const event = {
    id: crypto.randomUUID(),
    type,
    payload,
    webhook_url,
    status: "pending",
    created_at: new Date(),
    attempts: [],
    retry_count: 0,
    next_retry_at: Date.now(),
  };

  events.push(event);

  res.status(201).json(event);
});

// Get all
router.get("/", (req, res) => {
  res.json(events);
});

// Get one
router.get("/:id", (req, res) => {
  const event = events.find((e) => e.id === req.params.id);
  if (!event) return res.status(404).send("Not found");
  res.json(event);
});

// Retry dead
router.post("/:id/retry", (req, res) => {
  const event = events.find((e) => e.id === req.params.id);

  if (!event) return res.status(404).send("Not found");

  if (event.status !== "dead") {
    return res.status(400).send("Only dead events can be retried");
  }

  event.status = "pending";
  event.retry_count = 0;
  event.next_retry_at = Date.now();

  res.json({ message: "Re-queued" });
});

module.exports = router;
