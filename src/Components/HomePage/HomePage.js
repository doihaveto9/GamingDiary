import React, { useEffect, useState } from "react";
import axios from "axios";

import './HomePage.css';
import { API_BASE_URL } from "../Constants";

function HomePage() {
    const [stories, setStories] = useState([]);

    useEffect(() => {
      axios.get("http://localhost:8080/stories/getCurrentStories")
      .then(response => {
        setStories(response.data);
      })
      .catch(error => {
        console.error("Error fetching stories:", error);
      });
    }, []);

    return (
    <div className="container mt-4">
      <div className="row">
        {/* Left column: 2/3 width */}
        <div className="col-lg-8 mb-4">
          <div className="p-4 rounded shadow translucent text-light">
            <h2 className="oswald-font">Main Content</h2>
            {stories.map((story, idx) => (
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
            ))}
          </div>
        </div>
        {/* Right column: 1/3 width */}
        <div className="col-lg-4">
          <div className="mb-4 p-3 rounded shadow translucent text-light">
            <h4>Most Recent Story</h4>
            <p>Most Recent Story will go here</p>
          </div>
          <div className="p-3 rounded shadow translucent text-light">
            <h4>Your Most Viewed Story</h4>
            <p>Most Viewed Story will go here</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;