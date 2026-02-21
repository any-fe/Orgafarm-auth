import { Routes, Route } from 'react-router-dom';
import LoginPage from './Pages/LoginPage';
import RegisterPage from'./Pages/RegisterPage';
import NotFound from './Pages/404'
import ForgotPassword from './Pages/ForgotPasword'

const App = () => {
  return (
    <div>
    
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/RegisterPage" element={<RegisterPage />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/ForgotPassword" element={<ForgotPassword />} />
      </Routes>
    
    </div>
  );
};

export default App;
