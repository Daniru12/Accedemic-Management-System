import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import UniversityLanding from "./pages/Home/home";
import DashboardPage from "./pages/Admin/admindashboad";
import AboutUs from "./pages/AboutUs/about";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Create a wrapper component to handle header visibility
function AppContent() {
  const location = useLocation();

  return (
    <div className="App flex flex-col min-h-screen">
      {<Header />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<UniversityLanding />} />
          <Route path="/admin/dashboard" element={<DashboardPage />} />
          <Route path="/about-us" element={<AboutUs />} />
        </Routes>
      </main>
      {<Footer />}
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
