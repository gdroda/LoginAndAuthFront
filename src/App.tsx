import { useState } from 'react'
import './App.css';
import { GoogleLogin, googleLogout, type CredentialResponse } from '@react-oauth/google';



export default function Apps() {
    const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));

const Login = () => {
    const handleGoogleLoginSuccess = async (credentialResponse: CredentialResponse) => {
        const idToken = credentialResponse.credential;

        try {
            const response = await fetch('https://localhost:7037/api/auth/google', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ idToken: idToken })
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
    };

    const handleGoogleLoginError = () => {
        console.log('Google sign in unsuccessful.')
    }

    return (
        <div className="login-container">
            <GoogleLogin
                onSuccess={handleGoogleLoginSuccess}
                onError={handleGoogleLoginError}
                use_fedcm_for_prompt={true}
            />
        </div>
    )
}

const Logout = async () => {
    googleLogout();

    localStorage.removeItem('token');
    setLoggedIn(false);
    window.location.reload();
}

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



    return (
        <div>
            <form>
                <label htmlFor="nameText">Name: </label>
                <input type="text" id="nameText" name="nameText"></input><br></br>
                <input type="submit" value="Login"></input>
            </form>
            {loggedIn ?
                <h2>Welcome</h2> : Login()}
            {loggedIn ?
                <button onClick={() => Logout()}>Log Out</button>:<></>}
            
        </div>
    )
}

