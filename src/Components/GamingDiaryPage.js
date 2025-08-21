import React from "react";

//import './GamingDiaryPage.css'; // Import the CSS file for styling
//import { Button } from "bootstrap";

function GamingDiaryPage() {
    return (
    <div className="background">
        <h1 className="display-1 text-dark text-uppercase fst-italic text-center fw-bold">Gaming Diary</h1>
        <div className="content">
            <p className="text-dark fw-bold">Welcome to your gaming diary! Here you can track your gaming sessions, achievements, and more.</p>
            <br />
            <p className="text-center text-dark fw-bold">Click Below to enter the site!</p>
            <div className="d-flex justify-content-center">
                <button className="btn btn-info btn-lg border border-dark">
                    <p className="text-dark fw-bold">Enter</p>
                </button>
            </div>
            {/* Add more content or components as needed */}
        </div>
        {/* Add more components or features as needed */}
    </div>
    );
}

export default GamingDiaryPage;