import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from './Components/NavBar/NavBar';
import HomePage from './Components/HomePage/HomePage';
import LogIn from './Components/UserComponent/LogIn/LogIn';
import GamingDiaryPage from './Components/GamingDiaryPage';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUser] = useState("");

  return (
    <>
      <NavBar loggedIn={loggedIn} setLoggedIn={setLoggedIn} userName={username} />
      <div className='background'>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<GamingDiaryPage />} />
            <Route path='/home' element={<HomePage />} />
            <Route path='/login' element={<LogIn setLoggedIn={setLoggedIn} setUser={setUser} />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;