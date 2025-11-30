const express = require("express");
const Message = require("../models/Message");


const router = express.Router();


router.get("/:conversationId", async (req, res) => {
    const messages = await Message.find({ conversationId: req.params.conversationId });
    res.json(messages);
});

module.exports = router;