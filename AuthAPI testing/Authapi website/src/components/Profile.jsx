import React, {useEffect, useState} from 'react';
import axios from "axios";

function Profile() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        axios.get("http://localhost:5000/api/profile", {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        })
        .then((response) => setUser(response.data))
        .catch((error) => console.error(error));
        }, []);
        
        return (
            <div>
                {user ? (
                    <>
                    <h3> Welcome {user.name} </h3>
                    <p> Email: {user.email} </p>
                    </>
                ) : (
                    <p> Loading...</p>
                )}
            </div>
        );
    }
export default Profile;