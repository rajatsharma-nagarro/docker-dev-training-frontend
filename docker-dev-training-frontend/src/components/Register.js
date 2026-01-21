import React, { useState } from "react";
import { registerUser } from "../Api";

export default function Register() {
    const [form, setForm] = useState({ username: "", password: "" });
    const [msg, setMsg] = useState("");

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const response = await registerUser(form);
        if (response.data && response.data.message) {
            setMsg(response.data.message);
        } else {
            setMsg("Registration successful!");
        }
    } catch (error) {
        if (error.response && error.response.data && error.response.data.message) {
            setMsg(error.response.data.message);
        } else {
            setMsg("Registration failed.");
        }
    }
};


    return (
        <form onSubmit={handleSubmit}>
            <h2>Register</h2>
            <input name="username" placeholder="Username" onChange={handleChange} />
            <input name="password" type="password" placeholder="Password" onChange={handleChange} />
            <button type="submit">Register</button>
            <div>{msg}</div>
        </form>
    );
}
