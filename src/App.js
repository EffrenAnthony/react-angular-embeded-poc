import React from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Sidebar from './Siderbar';
import ReactPage1 from './pages/ReactPage1';
import ReactPage2 from './pages/ReactPage2';
import AngularPage1 from './pages/AngularPage1';
import AngularPage2 from './pages/AngularPage2';

function App() {
  return (
     <BrowserRouter>
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{ padding: '20px', flex: 1 }}>
          <Routes>
            <Route path="/page1" element={<ReactPage1 />} />
            <Route path="/page2" element={<ReactPage2 />} />
            <Route path="/angular1" element={<AngularPage1 />} />
            <Route path="/angular2" element={<AngularPage2 />} />
          </Routes>
        </div>
      </div>
     </BrowserRouter>
  );
}

export default App;
