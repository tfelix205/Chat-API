const Message = require("../models/Message");
const User = require("../models/User");
const queue = require("../utils/queue");
const Conversation = require("../models/Conversation");


module.exports =(io) => {
    io.on("connection", async (socket) => {
        console.log(`User connect: ${socket.id}`);

        // join all user conversation when they log in
        socket.on("user-online", async (username) => {
            
           const user = await User.findOneAndUpdate(
                { username },
                { online: true, socketId: socket.id },
                { new: true }
            );

            if (user) {
                //join rooms
                const convos = await Conversation.find({ members: user._id });
                convos.forEach(e => socket.join(c._id.toString()));
            }
            io.emit("presence-update", { username, online: true });
            console.log(`User online: ${username}`);
        });
        
        // send message inside conversation
        socket.on("send-message", async (data) => {
            const { conversationId, sender, text, fileUrl } = data; 

            queue.enqueue(data); //add to queue

            const message = await Message.create({
                conversationId,
                sender,
                text,
                fileUrl
            });

            //update last message
            await Conversation.findByIdAndUpdate(conversationId, {
                lastMessage: {
                    text,
                    sender,
                    createdAt: new Date()
                }
            });

            // broadcast to users in this conversation
            io.to(conversationId).emit("new-message", message);

            const onlineUsers = await User.find({ online: true });

            onlineUsers.forEach((u) => {
                io.to(u.socketId).emit("new-message", message);
            });
        });

        socket.on("disconnect", async () => {
            const user = await User.findOneAndUpdate(
                { socketId: socket.id },
                { online: false, socketId: null }
            );
            if (user) {
                io.emit("presence-update", { username: user.username, online: false });
            }
        });
        
    });
};
