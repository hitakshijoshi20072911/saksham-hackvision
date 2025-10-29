import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Snowflakes } from "@/components/Snowflakes";
import { AIChatbotButton } from "@/components/AIChatbotButton";
import { BackgroundDecorations } from "@/components/BackgroundDecorations";
import { RosePetals } from "@/components/RosePetals";
import { Watermark } from "@/components/Watermark";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Safety from "./pages/Safety";
import Community from "./pages/Community";
import Telehealth from "./pages/Telehealth";
import TelehealthAppointments from "./pages/TelehealthAppointments";
import TelehealthProducts from "./pages/TelehealthProducts";
import Jobs from "./pages/Jobs";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
      <BackgroundDecorations />
      <Watermark />
      <RosePetals />
      <Snowflakes />
      <AIChatbotButton />
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/safety" element={<Safety />} />
            <Route path="/community" element={<Community />} />
            <Route path="/telehealth" element={<Telehealth />} />
            <Route path="/telehealth/appointments" element={<TelehealthAppointments />} />
            <Route path="/telehealth/products" element={<TelehealthProducts />} />
            <Route path="/jobs" element={<Jobs />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
