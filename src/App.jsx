import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import UserTable from './components/UserTable/UserTable';
import UserDetail from './components/UserDetail/UserDetail';

const Navbar = () => (
  <nav className="navbar">
    <Link to="/" className="navbar-brand">
      <div className="navbar-logo">B</div>
      <div>
        <div className="navbar-title">BuyerFore<span>Sight</span></div>
        <div className="navbar-subtitle">User Directory</div>
      </div>
    </Link>
  </nav>
);

const App = () => (
  <BrowserRouter>
    <div className="bg-blobs">
      <div className="blob"></div>
      <div className="blob"></div>
      <div className="blob"></div>
    </div>
    <Navbar />
    <Routes>
      <Route
        path="/"
        element={
          <div className="page-wrapper">
            <UserTable />
          </div>
        }
      />
      <Route path="/user/:id" element={<UserDetail />} />
    </Routes>
  </BrowserRouter>
);

export default App;
