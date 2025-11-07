import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import Session from './Session';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

ReactDOM.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/session/:unique_id" element={<Session />} />
    </Routes>
  </BrowserRouter>,
  document.getElementById('root')
);