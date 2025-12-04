import { useState } from "react";
import Sidebar from "../components/Sidebar";
import MessageArea from "../components/MessageArea";


export default function ChatRoom({ username }) {
    const [currentConvo, setCurrentConvo] = useState(null);

    return (
        <div style={{ display: "flex", height: "100h" }}>
            <Sidebar onSelect={setCurrentConvo} />
            <MessageArea
              conversation={currentConvo}
              username={username} 
            />

        </div>
    );
}