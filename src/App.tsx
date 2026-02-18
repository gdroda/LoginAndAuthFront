import { useState, useEffect } from 'react'
import './App.css';

interface User {
    name: string;
    email: string;
}

export default function Apps() {
    const [userData, setUserData] = useState<User | null>(null);
    const [isLoading, setLoading] = useState(true);
    
    useEffect(() => {
        const initiateAuthorization = async () => {
            
            const checkLoginStatus = async () => {
                try {
                    const resp = await fetch("https://localhost:7037/api/auth/user", {
                        method: "GET",
                        credentials: "include"
                    })

                    if (resp.ok) {
                        const data = await resp.json();
                        setUserData(data);
                    } else {
                        setUserData(null);
                    }
                }
                catch (error) {
                    console.log(error);
                }
                finally {
                    setLoading(false);
                }
            }

            checkLoginStatus();
            
        }
        initiateAuthorization();
        
    }, []);



    if (isLoading) {
        return <div>Checking authentication...</div>;
    }

    const Login = async () => {
        window.location.href = "https://localhost:7037/api/auth/login";
    }

    const Logout = async () => {
        try {
            const response = await fetch("https://localhost:7037/api/auth/logout", {
                method: "POST",
                credentials: "include"
            });

            if (response.ok) {
                setUserData(null);
                window.location.href = "https://localhost:52565";
            }
        }
        catch (error) {
            console.log("Log out failed.", error);
        }
    }


    return (
        <div>
            {!userData ? (
                <button onClick={() => Login()}>Log in with Google</button>
            ) : (
                    <button onClick={() => Logout()}>Log Out</button>
            )}
            {userData ? (<h2>Data: {userData?.name}, {userData?.email}</h2>) : (<></>)}
        </div>
    )
}

