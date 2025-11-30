const mongoose = require("mongoose");


const ConversatiomSchema = new mongoose.Schema({
    members: [String]
});


module.exports = mongoose.model("Conversation", ConversationSchema)