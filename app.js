let mode = "qr";

const input = document.getElementById("textInput");
const qrBox = document.getElementById("qrCanvas");
const barcode = document.getElementById("barcode");
const qrBtn = document.getElementById("qrBtn");
const barBtn = document.getElementById("barBtn");
const generateBtn = document.getElementById("generateBtn");

qrBtn.onclick = () => {
  mode = "qr";
  qrBtn.classList.add("active");
  barBtn.classList.remove("active");
  generate();
};

barBtn.onclick = () => {
  mode = "barcode";
  barBtn.classList.add("active");
  qrBtn.classList.remove("active");
  generate();
};

generateBtn.onclick = generate;

function generate() {
  const text = input.value.trim();
  if (!text) return;

  if (mode === "qr") {
    qrBox.style.display = "block";
    barcode.style.display = "none";
    qrBox.innerHTML = "";

    new QRCode(qrBox, {
      text: text,
      width: 230,
      height: 230,
      colorDark: "#07080d",
      colorLight: "#ffffff",
      correctLevel: QRCode.CorrectLevel.H
    });
  } else {
    qrBox.style.display = "none";
    barcode.style.display = "block";
    barcode.innerHTML = "";

    JsBarcode(barcode, text, {
      format: "CODE128",
      width: 2,
      height: 90,
      displayValue: false,
      background: "#ffffff",
      lineColor: "#07080d"
    });
  }
}