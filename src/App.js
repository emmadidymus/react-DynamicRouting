import React from 'react';
import { Routes, Route, Link, useParams } from 'react-router-dom';

function User() {
  const { username } = useParams();
  return <h2>Welcome, {username}! 👋</h2>;
}

export default function App() {
  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Dynamic User Greeting</h1>
      <Link to="/user/Emmanuel">Go to Emmanuel</Link>
      <Routes>
        <Route path="/user/:username" element={<User />} />
      </Routes>
    </div>
  );
}
