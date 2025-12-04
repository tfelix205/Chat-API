const express = require("express");
const Conversation = require("../models/Conversation");
const Message = require("../models/Message");
const User = require("../models/User");
const jwt = require("jsonwebtoken");


const router = express.Router();


// helper function to get current user
function getUserId(req) {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return null;
    return jwt.verify(token, process.env.JWT_SECRET).id;
}


// CREATE DM (1-1 conversation)
router.post("/dm", async (req, res) => {
    const userId = getUserId(req);
    const { otherUserId } = req.body;


    //check if DM already exists
    let convo = await Conversation.findOne({
        isGroup: false,
        memebers: { $all: [userId, otherUserId] }
    });

    if (!convo) {
        convo = await Conversation.create({
            isGroup: false,
            memebers: [userId, otherUserId],
            createdBy: userId
        });
    }

    res.json(convo);
});



//CREATE GROUP
router.post("/group", async (req, res) => {
    const userId = getUserId(req);
    const { name, members } = req.body;

    const convo = await Conversation.create({
        isGroup: true,
        name,
        members: [userId, ...members],
        createdBy: userId
    });
    res.json(convo)
});



//GET ALL USER CONVERSATIONS
router.get("/", async (req, res) => {
    const userId = getUserId(req);

    const convo = await Conversation.find({ members: UserId })
    .populate("members", "username email")
    .sort({ updatedAt: -1 });

    res.json(convos);
});


//ADD MEMBER TO GROUP
router.post("/add-member", async (req, res) => {
    const { conversationId, userId } = req.body;

    await Conversation.findByIdAndUpdate(conversationId, {
        $addToSet: { members: userId }
    });

    res.json({ message: "User added" });
});



//REMOVE MEMBER
router.post("/remove-member", async (req, res) => {
    const { conversationId, userId } =  req.body;

    await Conversation.findByIdAndUpdate(conversationId, {
        $pull: { members: userId }
    });

    res.json({ message: "User  removed" });
});


module.exports = router;