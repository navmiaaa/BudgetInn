import React from 'react';
import { createRoot } from 'react-dom/client';
import App from '../App.jsx';

// Render the React app into the #root element
const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);
