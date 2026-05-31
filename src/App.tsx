import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AuthLayout } from './components/AuthLayout';
import { Dashboard } from './pages/Dashboard';
import { Services } from './pages/Services';
import { Recommendations } from './pages/Recommendations';
import { Integrations } from './pages/Integrations';
import { Alerts } from './pages/Alerts';
import { Reports } from './pages/Reports';
import { Profile } from './pages/Profile';
import { Team } from './pages/Team';
import { Billing } from './pages/Billing';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public auth routes — no sidebar */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Signup />} />
        </Route>

        {/* Protected app routes — with sidebar */}
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/analise" element={<Services />} />
          <Route path="/recomendacoes" element={<Recommendations />} />
          <Route path="/integracoes" element={<Integrations />} />
          <Route path="/relatorios" element={<Reports />} />
          <Route path="/configuracoes" element={<Profile />} />
          <Route path="/time" element={<Team />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/alertas" element={<Alerts />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
