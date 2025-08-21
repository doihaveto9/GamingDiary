import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
//import App from './App';
import reportWebVitals from './reportWebVitals';
import "bootstrap/dist/css/bootstrap.min.css";

// Imported Components
import GamingDiaryPage from './Components/GamingDiaryPage'; // Import the GamingDiaryPage component
//import App from './App';
import NavBar from './Components/NavBar/NavBar';
import HomePage from './Components/HomePage/HomePage';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <NavBar />
    <div className='background'>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<GamingDiaryPage />}/>
          <Route path='/home' element={<HomePage />}/>
        </Routes>
      </BrowserRouter>
    </div>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
