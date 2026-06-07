import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Punjab from "./pages/Punjab";
import Sindh from "./pages/Sindh";
import Pashtun from "./pages/Pashtun";
import Baloch from "./pages/Baloch";

const App = () => {
  return (
    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/punjab" element={<Punjab />} />

      <Route path="/sindh" element={<Sindh />} />

      <Route path="/pashtun" element={<Pashtun />} />

      <Route path="/baloch" element={<Baloch />} />

    </Routes>
  );
};

export default App;