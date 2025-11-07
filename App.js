// React main page for admin to start session

import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [session, setSession] = useState(null);
  const [showVideo, setShowVideo] = useState(false);

  const startSession = async () => {
    const res = await axios.post('http://localhost:4000/api/start-session');
    setSession(res.data);
    setShowVideo(true);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Live Session (Admin)</h1>
      {!showVideo && (
        <button onClick={startSession}>START SESSION</button>
      )}
      {session && (
        <div>
          <p>Session ID: <b>{session.unique_id}</b></p>
          <p>Share this session URL with users:<br/>
            <a href={session.userurl} target="_blank" rel="noopener noreferrer">{session.userurl}</a>
          </p>
        </div>
      )}
      {showVideo && (
        <div style={{marginTop: 24}}>
          <video
            width="640"
            height="360"
            controls
            src="https://www.w3schools.com/html/mov_bbb.mp4" /* Sample video */
            style={{ border: '1px solid #333', borderRadius: 8 }}
          >
            Your browser does not support the video tag.
          </video>
        </div>
      )}
    </div>
  );
}

export default App;