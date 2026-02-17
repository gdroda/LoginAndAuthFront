import { useState, useEffect } from 'react'
import './App.css';

interface User {
    name: string;
    email: string;
}


export default function Apps() {
    const [data, setData] = useState<User[]>([]);
    const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));

    /*
    useEffect(() => {
        
        }
    }, [setData])
    */
    

    const Login = async () => {
        window.location.href = "https://localhost:7037/api/auth/login";
    }

    const GetValue = async () => {
        try {
            const resp = await (await fetch("https://localhost:7037/api/auth/user", {
                method: "GET",
                    credentials: "include"
            })).json();
            console.log(resp)
            setData(resp)
        }
        catch (error) {
            console.log(error);
        }
    }

    

    const Logout = async () => {
        //localStorage.removeItem('token');
        //setLoggedIn(false); //remove?
        //window.location.reload();
    }

    return (
        <div>
            <form>
                <label htmlFor="nameText">Name: </label>
                <input type="text" id="nameText" name="nameText"></input><br></br>
                <input type="submit" value="Login"></input>
            </form>
            {!loggedIn ? (
                <button onClick={() => Login()}>Log in with Google</button>
            ) : (
                    <button onClick={() => Logout()}>Log Out</button>
            )}

            <button onClick={() => GetValue()}>Get Value</button><></>
            {data.map((datas) => (
                <h2>Data: {datas.name}</h2>
            ) )}
        </div>
    )
}

/*
const fetchProtectedData = async () => {
    const token = localStorage.getItem('token');

    const response = await fetch('https://localhost:7037/api/auth/google', {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
        }
    });
    const data = await response.json();
    return data;
}

*/

