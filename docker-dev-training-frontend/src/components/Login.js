import React, { useState } from "react";
import { loginUser } from "../Api";

export default function Login() {
    const [form, setForm] = useState({ username: "", password: "" });
    const [msg, setMsg] = useState("");

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await loginUser(form);
            console.log(res.data);
            
            setMsg(res.data === true ? "Login successfull!" : "Invalid credentials.");
        } catch {
            setMsg("Login failed.");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>
            <input name="username" placeholder="Username" onChange={handleChange} />
            <input name="password" type="password" placeholder="Password" onChange={handleChange} />
            <button type="submit">Login</button>
            <div>{msg}</div>
        </form>
    );
}
