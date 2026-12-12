import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { IntroScreen } from "./Components/IntroScreen";
import { Toaster } from "./Components/ui/toaster";
import { ToastProvider } from "./Components/ui/toast";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <ToastProvider>
      <Toaster />
      <AnimatePresence>
        {showIntro && <IntroScreen onFinish={() => setShowIntro(false)} />}
      </AnimatePresence>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
