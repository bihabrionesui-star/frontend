function loginUser() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPass").value;

  if (!email || !password) {
    alert("Please fill in all fields.");
    return;
  }

  // sample reservation code (for demo)
  const reservationCode = "PSM-" + Math.floor(Math.random() * 900000 + 100000);

  showQRCode(reservationCode);
}

function signupUser() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPass").value;

  if (!name || !email || !password) {
    alert("Please fill in all fields.");
    return;
  }

  // generate reservation code
  const reservationCode = "PSM-" + Math.floor(Math.random() * 900000 + 100000);

  showQRCode(reservationCode);
}

function showQRCode(code) {
  document.getElementById("authContainer").innerHTML = `
    <h2>Your Reservation QR</h2>
    <div id="qrDisplay"></div>
    <p>Reservation Code: <strong>${code}</strong></p>
  `;

  new QRCode(document.getElementById("qrDisplay"), {
    text: code,
    width: 160,
    height: 160
  });
}