import React, { useEffect, useState } from "react";
import axios from "axios";

import Spinner from "react-bootstrap/Spinner";

import './HomePage.css';
import { API_BASE_URL } from "../Constants";

function HomePage() {
    const [stories, setStories] = useState([]);
    const [mostRecent, setMostRecent] = useState(null);
    const [mostViewed, setMostViewed] = useState(null);
    const [loadingMainContent, setLoadingMainContent] = useState(true);
    const [loadingMostRecent, setLoadingMostRecent] = useState(true);
    const [loadingMostViewed, setLoadingMostViewed] = useState(true);

    useEffect(() => {
      setLoadingMainContent(true);
      setLoadingMostRecent(true);
      setLoadingMostViewed(true);
      
      axios.get(`${API_BASE_URL}/stories/getCurrentStories`)
      .then(response => {
        setStories(response.data);
        setLoadingMainContent(false);
      })
      .catch(error => {
        console.error("Error fetching stories:", error);
        setLoadingMainContent(false);
      });

      axios.get(`${API_BASE_URL}/stories/getMostRecentlyUpdatedStory`)
      .then(response => {
        setMostRecent(response.data);
        setLoadingMostRecent(false);
      })
      .catch(error => {
        console.error("Error fetching most recent story:", error);
        setLoadingMostRecent(false);
      });

      axios.get(`${API_BASE_URL}/stories/getMostViewedStory`)
      .then(response => {
        setMostViewed(response.data);
        setLoadingMostViewed(false);
      })
      .catch(error => {
        console.error("Error fetching most viewed story:", error);
        setLoadingMostViewed(false);
      })

    }, []);

    return (
    <div className="container mt-4">
      <div className="row">
        {/* Left column: 2/3 width */}
        <div className="col-lg-8 mb-4">
          <div className="p-4 rounded shadow translucent text-light">
            <h2 className="oswald-font">Main Content</h2>
            {loadingMainContent ? (
              <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "200px" }}>
                <Spinner animation="border" variant="light" />
              </div>
            ) : (
            stories.map((story, idx) => (
              <div key={idx} className="d-flex align-items-start mb-4">
                <img 
                  src="ReactJS\gaming-diary\src\assets\image-placeholder_8136031(1).png"
                  className="me-3 rounded"
                  style={{ width: "64px", height: "64px", objectFit: "cover" }}
                />
                <div>
                  <h5 className="mb-1">{story.title}</h5>
                  <div className="mb-1"><strong>Author:</strong> {story.author}</div>
                  <div>
                    <strong>Comments:</strong>
                    <ul className="mb-0">
                      {story.comments && story.comments.map((comment, cIdx) => (
                        <li key={cIdx}>{comment}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))
          )}
          </div>
        </div>
        {/* Right column: 1/3 width */}
        <div className="col-lg-4">
          <div className="mb-4 p-3 rounded shadow translucent text-light">
            <h4>Most Recent Story</h4>
            {loadingMostRecent ? (
              <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "200px" }}>
                <Spinner animation="border" variant="light" />
              </div>
            ) : (
              // <p>Most Recent Story will go here</p>
              <div className="d-flex align-items-start mb-4">
                <img 
                  src="ReactJS\gaming-diary\src\assets\image-placeholder_8136031(1).png"
                  className="me-3 rounded"
                  style={{ width: "64px", height: "64px", objectFit: "cover" }}
                />
                <div>
                  <h5 className="mb-1">{mostRecent.title}</h5>
                  <div className="mb-1"><strong>Author:</strong> {mostRecent.author}</div>
                  <div>
                    <strong>Comments:</strong>
                    <ul className="mb-0">
                      {mostRecent.comments && mostRecent.comments.map((comment, cIdx) => (
                        <li key={cIdx}>{comment}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="p-3 rounded shadow translucent text-light">
            <h4>Your Most Viewed Story</h4>
            {loadingMostViewed ? (
              <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "200px" }}>
                <Spinner animation="border" variant="light" />
              </div>
            ) : (
              // <p>Most Viewed Story will go here</p>
              <div className="d-flex align-items-start mb-4">
                <img 
                  src="ReactJS\gaming-diary\src\assets\image-placeholder_8136031(1).png"
                  className="me-3 rounded"
                  style={{ width: "64px", height: "64px", objectFit: "cover" }}
                />
                <div>
                  <h5 className="mb-1">{mostViewed.title}</h5>
                  <div className="mb-1"><strong>Author:</strong> {mostViewed.author}</div>
                  <div>
                    <strong>Comments:</strong>
                    <ul className="mb-0">
                      {mostViewed.comments && mostViewed.comments.map((comment, cIdx) => (
                        <li key={cIdx}>{comment}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;