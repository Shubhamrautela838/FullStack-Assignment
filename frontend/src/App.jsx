import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import TournamentPage from "./pages/TournamentPage";
import Info from "./pages/Info";
import Game from "./pages/Game";

function App() {
  return (
    
    <BrowserRouter>
    
    

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/tournament"
          element={<TournamentPage/>}
        />
         <Route
          path="/services"
          element={<Game/>}
        />
        <Route path="/portfolio" element={<Info />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
