

// import QR from "./QR";
// import Menu from "./Menu";

// function App() {
//   return (
//     <div style={{ maxWidth: "600px", margin: "auto" }}>
//       <QR />
//       <hr style={{ margin: "30px 0" }} />
//       <Menu />
//     </div>
//   );
// }

// export default App;


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menu from "./Menu";
import QR from "./QR";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Customer */}
        <Route path="/" element={<Menu />} />

        {/* Cafe owner */}
        <Route path="/qr" element={<QR />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

