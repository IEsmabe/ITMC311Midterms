const express = require("express");

const router = express.Router();

let tickets = [];

// GET all tickets
router.get("/", (req, res) => {
  res.json(tickets);
});

// POST a new ticket
router.post("/", (req, res) => {
  const ticket = {
    id: tickets.length + 1,
    title: req.body.title,
    description: req.body.description,
    status: "open",
    createdAt: new Date()
  };

  tickets.push(ticket);

  res.status(201).json(ticket);
});

module.exports = router;
