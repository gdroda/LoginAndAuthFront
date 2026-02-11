//import { useState } from 'react'
import './App.css';
import { GoogleLogin, type CredentialResponse } from '@react-oauth/google';



export default function Apps() {
  return (
      <div>
          <form>
              <label htmlFor="nameText">Name: </label>
              <input type="text" id="nameText" name="nameText"></input><br></br>
              <input type="submit" value="Login"></input>
          </form>
          {Login()}
      </div>
  )
}

// FIX CORS / ADD LOG OFF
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
                onError={handleGoogleLoginError }
            />
        </div>
    )
}

