import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard';
import Profile from './Profile';
import MyTrips from './MyTrips';
import SearchPage from './SearchPage';
import ResultDetail from './ResultDetail';
import Community from './Community';
import CalendarPage from './CalendarPage';
import AdminPanel from './AdminPanel';
import CreateTrip from './CreateTrip';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/my-trips" element={<MyTrips />} />
        <Route path="/explore" element={<SearchPage />} />
        <Route path="/explore/:id" element={<ResultDetail />} />
        <Route path="/community" element={<Community />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/create-trip" element={<CreateTrip />} />
      </Routes>
    </Router>
  );
}

export default App;