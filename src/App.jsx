
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Login from './components/Login';
import SignUp from './components/SignUp';
import Dashboard from './pages/Dashboard';
import Navbar from './components/Navbar';
import ProjectManagement from './pages/ProjectManagement';
import Task from './pages/Task';
import Team from './pages/Team';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/Dashboard" element={<Dashboard />} />
          <Route path="/Navbar" element={<Navbar />} />
          <Route path="/ProjectManagement" element={<ProjectManagement />} />
          <Route path="/Task" element={<Task />} />
          <Route path="/Team" element={<Team/>} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
