import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import UniversityLanding from "./pages/Home/home";
import DashboardPage from "./pages/Admin/admindashboad";
import Header from "./components/Header";

// Create a wrapper component to handle header visibility
function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<UniversityLanding />} />
        <Route path="/admin/dashboard" element={<DashboardPage />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
