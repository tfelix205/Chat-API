import { useState } from "react";
import axios from "axios";

export default function Register({ onSwitch }) {
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");


    async function handleRegister() {
        await axios.post("http://localhost:5000/api/auth/register", {
            email,
            username,
            password
        });

        alert("Registration complete");
        onSwitch();
    }


    return (
        <div style={{ padding: 40}}>
            <h2>Register</h2>


            <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/><br/>
            <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)}/><br/>
            <input placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)}/><br/>

            <button onClick={handleRegister}>Create account</button>

        </div>
    );
}