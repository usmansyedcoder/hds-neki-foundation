import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthProvider } from "./context/AuthContext";

// Layouts
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AdminLayout from "./components/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";

// Public Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Programs from "./pages/Programs";
import News from "./pages/News";
import NewsDetail from "./pages/NewsDetail";
import Donate from "./pages/Donate";
import Volunteer from "./pages/Volunteer";
import Contact from "./pages/Contact";

// Admin Pages
import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import ManagePrograms from "./pages/admin/ManagePrograms";
import ManageNews from "./pages/admin/ManageNews";
import ManageDonations from "./pages/admin/ManageDonations";
import ManageContacts from "./pages/admin/ManageContacts";
import ManageVolunteers from "./pages/admin/ManageVolunteers";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        {/* Navbar is now global, so it shows everywhere */}
        <Navbar />

        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={
              <>
                <main className="min-h-[80vh]">
                  <Home />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/about"
            element={
              <>
                <main className="min-h-[80vh]">
                  <About />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/programs"
            element={
              <>
                <main className="min-h-[80vh]">
                  <Programs />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/news"
            element={
              <>
                <main className="min-h-[80vh]">
                  <News />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/news/:slug"
            element={
              <>
                <main className="min-h-[80vh]">
                  <NewsDetail />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/donate"
            element={
              <>
                <main className="min-h-[80vh]">
                  <Donate />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/volunteer"
            element={
              <>
                <main className="min-h-[80vh]">
                  <Volunteer />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <main className="min-h-[80vh]">
                  <Contact />
                </main>
                <Footer />
              </>
            }
          />

          {/* Admin Login */}
          <Route path="/admin/login" element={<Login />} />

          {/* Protected Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="programs" element={<ManagePrograms />} />
            <Route path="news" element={<ManageNews />} />
            <Route path="donations" element={<ManageDonations />} />
            <Route path="contacts" element={<ManageContacts />} />
            <Route path="volunteers" element={<ManageVolunteers />} />
          </Route>
        </Routes>
        <ToastContainer position="top-right" autoClose={3000} />
      </BrowserRouter>
    </AuthProvider>
  );
}
