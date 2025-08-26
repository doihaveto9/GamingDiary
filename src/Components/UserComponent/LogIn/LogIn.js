import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../../Constants";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import CryptoJS from "crypto-js";

function LogIn({ setLoggedIn, setUser }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // Send login request to your API
        const hashedPassword = CryptoJS.SHA256(password).toString();
        const requestBody = {
            username: username,
            password: hashedPassword
        }

        axios.post(`${API_BASE_URL}/user/logInUser`, 
        requestBody,
        { headers: { "Content-Type": "application/json" } })
        .then(response => {
            // Handle successful login (e.g., save token, redirect)
            console.log("Login success:", response.data);
            sessionStorage.setItem("username", response.data);
            sessionStorage.setItem("loggedIn", true);
            //setLoggedIn(true);
            //setUser(response.data);

            navigate("/home");
            window.location.reload();
        })
        .catch(error => {
            // Handle login error
            console.error("Login failed:", error);
        });
    }

    return (
        <Form onSubmit={handleSubmit} className="p-4 rounded shadow translucent text-light">
            <h2 className="mb-3">Log In</h2>
            <Form.Group className="mb-3" controlId="formUsername">
                <Form.Label>Username</Form.Label>
                <Form.Control
                    type="text"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />
            </Form.Group>
            <div className="d-flex justify-content-between">
                <Button variant="primary" type="submit">
                    Log In
                </Button>
                <Button variant="secondary" type="button">
                    Register
                </Button>
            </div>
        </Form>
    )
}

export default LogIn;