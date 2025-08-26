import React, { useState, useEffect } from "react";

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function NavBar({ loggedIn, userName }) {

    //const [loggedIn, setLoggedIn] = useState(false);
    //const [username, setUsername] = useState("");

    // useEffect(() => {
    //     const storedUsername = sessionStorage.getItem("username");
    //     //setLoggedIn(!!username); // true if username exists, false otherwise
    //     //setUsername(storedUsername || "");
    // }, []);
    const logOut = () => {
        sessionStorage.removeItem("username");
        sessionStorage.removeItem("loggedIn");
        window.location.reload();
    }

    return(
        <Navbar expand="lg" style={{ backgroundColor: "#00bcd4" }} 
                className="border border-dark fixed-top" data-bs-theme="dark">
            <Container>
                <Navbar.Brand>
                    <h1 className="display-6 text-uppercase fst-italic text-center fw-bold">Gaming Diary</h1>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="me-auto">
                    <Nav.Link href="home">Home</Nav.Link>
                    {sessionStorage.getItem("loggedIn") && sessionStorage.getItem("username") ? (
                        <NavDropdown title={sessionStorage.getItem("username")} id="basic-nav-dropdown">
                            <NavDropdown.Item href="profile">Profile</NavDropdown.Item>
                            <NavDropdown.Item onClick={logOut}>Log Out</NavDropdown.Item>
                        </NavDropdown>
                    ) : (
                        <Nav.Link href="login">Log In / Register</Nav.Link>
                    )}
                    {/* <NavDropdown title="Dropdown" id="basic-nav-dropdown">
                    <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                    <NavDropdown.Item href="#action/3.2">
                        Another action
                    </NavDropdown.Item>
                    <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
                    <NavDropdown.Divider />
                    <NavDropdown.Item href="#action/3.4">
                        Separated link
                    </NavDropdown.Item>
                    </NavDropdown> */}
                </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavBar;