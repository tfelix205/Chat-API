const Message = require("../models/Message");
const User = require("../models/User");
const queue = require("../utils/queue");


module.exports =(io) => {
    io.on("connection", async (socket) => {
        console.log(`User connect: ${socket.id}`);


        socket.on("user-online", async (username) => {
            await User.findOneAndUpdate(
                { username },
                { online: true, socketId: socket.id },
                { upsert: true }
            );
            io.emit("presence-update", { username, online: true });
        });

        socket.pn("send-message", async (data) => {
            const { conversationId, sender, text, fileUrl } = data; 

            queue.enqueue(data); //add to queue

            const message = await Message.create({
                conversationId,
                sender,
                text,
                fileUrl
            });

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
