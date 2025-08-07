import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div style={{
      width: '200px',
      background: '#f0f0f0',
      padding: '20px',
      height: '100vh'
    }}>
      <h3>Menú</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><Link to="/page1">React Page 1</Link></li>
        <li><Link to="/page2">React Page 2</Link></li>
        <li><Link to="/angular1">Angular App 1</Link></li>
        <li><Link to="/angular2">Angular App 2</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;
