// React session view for student/user via session link

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function Session() {
  const { unique_id } = useParams();
  const [session, setSession] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:4000/api/session/${unique_id}`)
      .then(res => res.json())
      .then(data => setSession(data));
  }, [unique_id]);

  if (!session) return <div>Loading session...</div>;
  return (
    <div style={{ padding: 40 }}>
      <h2>Live Session (Student/User)</h2>
      <p>Session ID: <b>{session.unique_id}</b></p>
      <video
        width="640"
        height="360"
        controls
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        style={{ border: '1px solid #333', borderRadius: 8 }}
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
}

export default Session;