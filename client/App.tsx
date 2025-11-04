import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppContextProvider } from "./context/AppContext";
import Index from "./pages/Index";
import Welcome from "./pages/Welcome";
import Archive from "./pages/Archive";
import Categorize from "./pages/Categorize";
import Studio from "./pages/Studio";
import Audio from "./pages/Audio";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <AppContextProvider>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/categorize" element={<Categorize />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/audio" element={<Audio />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AppContextProvider>
    </BrowserRouter>
  );
}

export default App;
