// import QRCode from "qrcode.react";

// function QR() {
//   return (
//     <div style={{ textAlign: "center", margin: "20px" }}>
//       <h3>📱 Scan QR to Open Cafe Menu</h3>

//       <QRCode
//         value="http://localhost:5173"
//         size={200}
//       />

//       <p>Scan this QR using phone camera</p>
//     </div>
//   );
// }

// export default QR;




import { QRCodeCanvas } from "qrcode.react";

function QR() {
  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <h3>📱 Scan QR to Open Cafe Menu</h3>

      <QRCodeCanvas
        value="http://localhost:5173"
        size={200}
      />

      <p>Scan this QR using phone camera</p>
    </div>
  );
}

export default QR;
