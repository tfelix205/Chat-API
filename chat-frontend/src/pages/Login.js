import { useState} from "react";
import axios from "axios"

export default function Login({ onLogin }) {
    const [ email, setEmail ] = useState("");
    const [ password, setPassword] = useState("");

    async function handleLogin() {
        try {
            const res = await axios.post("http://localhost:5000/api/auth/login", {
                email,
                password
            });

            localStorage.setItem("token", res.data.token);
            onLogin(res.data.user);

        } catch (e) {
            alert("Invalid credentials");
        }
    }


    return (
        <div style={{ padding: 40 }}>
            <h2>Login</h2>

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
            /><br/>

            <input 
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}  
            /><br/>

            <button onclick={handleLogin}>Login</button>

        </div>
    );

    
   
}