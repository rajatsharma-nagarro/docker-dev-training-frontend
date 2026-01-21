import React, { useState } from "react";
import { getUserByUserName } from "../Api";

export default function UserDetails() {
    const [id, setId] = useState("");
    const [user, setUser] = useState(null);

    const handleFetch = async () => {
        try {
            const res = await getUserByUserName(id);
            setUser(res.data);
        } catch {
            setUser(null);
        }
    };

    return (
        <div>
            <h2>Get User By UserName</h2>
            <input value={id} onChange={e => setId(e.target.value)} placeholder="User Name" />
            <button onClick={handleFetch}>Fetch</button>
            {user && (
                <div>
                    <div>ID: {user.id}</div>
                    <div>Username: {user.username}</div>
                </div>
            )}
        </div>
    );
}
