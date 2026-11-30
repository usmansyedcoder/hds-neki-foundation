import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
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

// 1. Public Layout
const PublicLayout = () => {
  return (
    <>
      <Navbar />
      <main className="min-h-[80vh]">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

// 2. Admin Layout (Wrapped with Navbar!)
const AdminWrapper = () => {
  return (
    <>
      <Navbar />
      <AdminLayout /> {/* The Sidebar Layout renders here */}
    </>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:slug" element={<NewsDetail />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/volunteer" element={<Volunteer />} />
            <Route path="/contact" element={<Contact />} />
          </Route>

          {/* ADMIN LOGIN (Standalone) */}
          <Route path="/admin/login" element={<Login />} />

          {/* PROTECTED ADMIN ROUTES */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminWrapper />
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
