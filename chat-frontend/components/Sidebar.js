import axios from "axios";
import { useState, useEffect } from "react";

export default function Sidebar({ onSelect }) {
    const [conversations, setConversations] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem("token");

        axios.get("http://localhost:5000/api/conversations", {
            headers: { Authorization: "Bearer " + token }
        }).then(res => {
            setConversations(res.data);
        });
    }, []);

    return (
        <div style={{ width: 250, borderRight: "1px solid #ddd", padding: 10 }}>
            <h3>Chats</h3>
            {conversations.map(c => (
                <div
                key={c._id}
                style={{ padding: 10, cursor: "pointer" }}
                onClick={() => onSelect(c)}
                >
                    <b>{c.isGroup ? c.name : c.members[1]?.username}</b>
                    <br />
                    <small>{c.lastMessage?.text || "No messages yet"}</small>

                </div>
            ))}
        </div>
    );
}