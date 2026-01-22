import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Doctors from "./pages/Doctors";
import PatientAuth from "./pages/auth/PatientAuth";
import HospitalAuth from "./pages/auth/HospitalAuth";
import PatientDashboard from "./pages/patient/PatientDashboard";
import PatientAppointments from "./pages/patient/PatientAppointments";
import PatientProfile from "./pages/patient/PatientProfile";
import HospitalDashboard from "./pages/hospital/HospitalDashboard";
import HospitalAppointments from "./pages/hospital/HospitalAppointments";
import NotFound from "./pages/NotFound";
import Debug from "./pages/Debug";
import { PageTransition } from "./components/layout/PageTransition";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<PageTransition><Index /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/doctors" element={<PageTransition><Doctors /></PageTransition>} />
            <Route path="/patient/auth" element={<PageTransition><PatientAuth /></PageTransition>} />
            <Route path="/patient/dashboard" element={<PageTransition><PatientDashboard /></PageTransition>} />
            <Route path="/patient/appointments" element={<PageTransition><PatientAppointments /></PageTransition>} />
            <Route path="/patient/profile" element={<PageTransition><PatientProfile /></PageTransition>} />
            <Route path="/hospital/auth" element={<PageTransition><HospitalAuth /></PageTransition>} />
            <Route path="/hospital/dashboard" element={<PageTransition><HospitalDashboard /></PageTransition>} />
            <Route path="/hospital/appointments" element={<PageTransition><HospitalAppointments /></PageTransition>} />
            <Route path="/debug" element={<Debug />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
