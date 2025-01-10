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
import Footer from "./components/Footer";
import Login from "./pages/login/login"; // Import the login page
import Signup from "./pages/login/signup"; // Import the signup page
import AboutUs from "./pages/AboutUs/about";
import FAQ from "./pages/FAQ/FAQ";
import Resource from "./pages/Resource/Resource";
import UserProfile from "./pages/UserProfile/profile";
import Contact from "./pages/contactus/contact";


// Create a wrapper component to handle header/footer visibility
function AppContent() {
  const location = useLocation();
  
  // Hide Header/Footer for login and signup pages
  const hideHeaderFooter = location.pathname === "/login" || location.pathname === "/signup";

  return (
    <div className="App flex flex-col min-h-screen">
      {/* Conditionally render Header */}
      {!hideHeaderFooter && <Header />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<UniversityLanding />} />
          <Route path="/admin/dashboard" element={<DashboardPage />} />
          <Route path="/login" element={<Login />} /> {/* Login route */}
          <Route path="/signup" element={<Signup />} /> {/* Signup route */}
          <Route path="/about" element={<AboutUs />} /> 
          <Route path="/faq" element={<FAQ />} /> 
          <Route path="/resource" element={<Resource/>}/>
          <Route path="/profile" element={<UserProfile/>}/>
          <Route path="/contact" element={<Contact/>}/>
        </Routes>
      </main>
      {/* Conditionally render Footer */}
      {!hideHeaderFooter && <Footer />}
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
