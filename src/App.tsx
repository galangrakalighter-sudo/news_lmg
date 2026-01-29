import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Category from "./pages/Category";
import CategoryDetail from "./pages/DetailCategory";
import Detail from "./pages/Detail";
// import Template_2 from "./pages/template_2";
// import Template_3 from "./pages/template_3";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* <Route path="/tentang" element={<About />} /> */}
          {/* <Route path="/wedding_template_2" element={<Template_2 />} />
          <Route path="/wedding_template_3" element={<Template_3 />} /> */}
          <Route path="/" element={<Home />} />
          <Route path="/Categories" element={<Category />} />
          <Route path="/category/:categoryName" element={<CategoryDetail />} />
          <Route path="/News/:id" element={<Detail />} />
          {/* <Route path="/card" element={<Card />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/privacy-policy" element={<Policy />} /> */}
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
