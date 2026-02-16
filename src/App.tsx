import { useState, useEffect } from 'react'
import './App.css';



export default function Apps() {
    const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));

    /*
    useEffect(() => {
        if (auth.isAuthenticated && auth.user) {
            const idToken = auth.user.id_token;
            SendToken(idToken);
        }
    }, [auth.isAuthenticated, auth.user])

    */

    const Login = async () => {
        window.location.href = "https://localhost:7037/api/auth/login";
    }

    const SendToken = async (token: string | undefined) => {
        try {
            const response = await fetch('https://localhost:7037/api/auth/google', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ idToken: token })
            });

            if (!response.ok) {
                throw new Error('Login failed on backend.')
            }

            const data = await response.json();
            const myJwtToken = data.token;

            localStorage.setItem('jwt', myJwtToken);

            setLoggedIn(true);
            console.log('Login successful.')
        }
        catch (error) {
            console.error('Error logging in :', error);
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

