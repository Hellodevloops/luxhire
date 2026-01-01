import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { InductionLayout } from "@/layouts/InductionLayout";
import Welcome from "./pages/Welcome";
import LuxuryIndustry from "./pages/LuxuryIndustry";
import CallProcess from "./pages/CallProcess";
import JobPitching from "./pages/JobPitching";
import SalaryNegotiation from "./pages/SalaryNegotiation";
import Communication from "./pages/Communication";
import BrandDirectory from "./pages/BrandDirectory";
import Checklist from "./pages/Checklist";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<InductionLayout />}>
            <Route path="/" element={<Welcome />} />
            <Route path="/luxury-industry" element={<LuxuryIndustry />} />
            <Route path="/call-process" element={<CallProcess />} />
            <Route path="/job-pitching" element={<JobPitching />} />
            <Route path="/salary-negotiation" element={<SalaryNegotiation />} />
            <Route path="/communication" element={<Communication />} />
            <Route path="/brand-directory" element={<BrandDirectory />} />
            <Route path="/checklist" element={<Checklist />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
