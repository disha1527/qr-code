

import { QRCodeCanvas } from "qrcode.react";

function QR() {
  const downloadQR = () => {
    const canvas = document.querySelector("canvas");
    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");
    let downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = "cafe-menu-qr.png";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <h3>📱 Scan QR to Open Cafe Menu</h3>
      <QRCodeCanvas
        value="https://reliable-pixie-992c83.netlify.app/"
        size={200}
       
      />
      <p>Scan this QR using phone camera</p>
      <button onClick={downloadQR}>Download QR</button>
    </div>
  );
}

export default QR;
