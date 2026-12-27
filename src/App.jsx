import { BrowserRouter, Routes, Route } from "react-router";
import { useEffect } from "react";
import { useLocation } from "react-router";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import DepartmentPage from "./pages/DepartmentPage";
import DoctorsPage from "./pages/DoctorsPage";
import DoctorProfile from "./pages/DoctorProfile";
import AppointmentPage from "./pages/AppointmentPage";
import DemoAdmin from "./pages/DemoAdmin";
import MobileNavigation from "./components/MobileNavigation";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const timeout = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth"
        });
      }, 100);

      return () => window.clearTimeout(timeout);
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function SiteLayout() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");

  return (
    <>
      <ScrollManager />
      {!isAdmin && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/departments/:slug"
          element={<DepartmentPage />}
        />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/doctors/:doctorId" element={<DoctorProfile />} />
        <Route path="/appointments" element={<AppointmentPage />} />
        <Route path="/appointment" element={<AppointmentPage />} />
        <Route path="/admin" element={<DemoAdmin />} />
        <Route path="/admin/dashboard" element={<DemoAdmin />} />
        <Route path="*" element={
          <main className="not-found">
            <h1>Page Not Found</h1>
            <a href="/">Return Home</a>
          </main>
        } />
      </Routes>

      {!isAdmin && <Footer />}
      {!isAdmin && <MobileNavigation />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteLayout />
    </BrowserRouter>
  );
}
