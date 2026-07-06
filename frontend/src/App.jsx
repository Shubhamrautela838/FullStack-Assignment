import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import TournamentPage from "./pages/TournamentPage";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/tournament"
          element={<TournamentPage/>}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
