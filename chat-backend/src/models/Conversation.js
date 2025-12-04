const mongoose = require("mongoose");


const ConversationSchema = new mongoose.Schema({
    isGroup: {
        type: Boolean,
        default: false
    },

    name: {
        type: String
    },

    members: [{
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User"
    }],

    createdBy: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User"
    },

    lastMessage: {
        text: String,
        sender: String,
        createdAt: Date
    }

}, {timestamp: true });


module.exports = mongoose.model("Conversation", ConversationSchema)