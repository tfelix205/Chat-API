import { useEffect, useState } from "react";
import axios from "axios";
import { socket } from "../socket";


export default function MessageArea({ conversation, username}) {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        if (!conversation) return;


        // fetch messages
        axios.get(`http://localhost:5000/api/messages/${conversation._id}`)
          .then(res => setMessages(res.data));

        // receive live messages
        socket.on("new-message", (msg) => {
            if (msg.conversationId == conversation._id) {
                setMessages(prev => [...prev, msg]);
            }
        });
    }, [conversation]);

    function sendMessage(e) {
        if (e.key !== "Enter") return;

        socket.emit("send-message", {
            conversationId: conversation._id,
            sender: username,
            text: e.target.value
        });

        e.target.value = ""
    }

    if (!conversation) {
        return <div style={{ padding: 20}}>Select a chat</div>;
    }

    return (
        <div style={{ flex: 1, padding: 20 }}>
            <h3>{conversation.isGroup ? conversation.name : "Direct Message"}</h3>


            <div style={{ height: "80%", overflowY: "scroll"}}>
                {messages.map(m => (
                    <div key={m._id}>
                        <b>{m.sender}:</b> {m.text}

                    </div>
                ))}

            </div>
            <input
              placeholder="Type..."
              onKeyDown={sendMessage}
              style={{ width: "100%", padding: 10 }}
             />


        </div>
    );
}