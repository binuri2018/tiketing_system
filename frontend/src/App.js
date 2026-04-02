import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import TicketCreationPage from './pages/TicketCreationPage';
import TicketListPage from './pages/TicketListPage';
import TechnicianDashboard from './pages/TechnicianDashboard';
import ReportingDashboard from './pages/ReportingDashboard';
import TicketDetailsPage from './pages/TicketDetailsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<TicketListPage />} />
          <Route path="create" element={<TicketCreationPage />} />
          <Route path="ticket/:id" element={<TicketDetailsPage />} />
          <Route path="technician" element={<TechnicianDashboard />} />
          <Route path="reports" element={<ReportingDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
