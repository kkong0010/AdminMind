import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import ChatInterface from './pages/ChatInterface';
import Approvals from './pages/Approvals';
import Reimbursement from './pages/Reimbursement';
import Visitors from './pages/Visitors';
import TeamBuilding from './pages/TeamBuilding';
import Supplies from './pages/Supplies';
import Assets from './pages/Assets';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/chat" element={<ChatInterface />} />
          <Route path="/approvals" element={<Approvals />} />
          <Route path="/reimbursement" element={<Reimbursement />} />
          <Route path="/visitors" element={<Visitors />} />
          <Route path="/teambuilding" element={<TeamBuilding />} />
          <Route path="/supplies" element={<Supplies />} />
          <Route path="/assets" element={<Assets />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
