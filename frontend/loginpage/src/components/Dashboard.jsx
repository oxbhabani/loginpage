import { useState, useEffect } from "react";
import axios from "axios";

function Dashboard() {

    const [user, setUser] = useState(null);

    const getProfile = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await axios.get(
                "http://localhost:5000/api/auth/profile",
                {
                    headers: {
                        Authorization: token,
                    },
                }
            );

            setUser(res.data.user);

        } catch (error) {
            alert("Please login first");
        }
    };

    useEffect(() => {
        getProfile();
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        alert("Logout successfully");
        window.location.reload();
    };

    return (
        <div>
            <h2>Dashboard</h2>

            {user ? (
                <>
                    <h3>Welcome {user.name}</h3>
                    <p>User ID: {user.id}</p>

                    <button onClick={logout}>Logout</button>
                </>
            ) : (
                <h3>Loading...</h3>
            )}
        </div>
    );
}

export default Dashboard;