// Your Firebase Config Here
 const firebaseConfig = {
    apiKey: "AIzaSyB3vbgfd1DAg-ZfKTMTj6J7vrojx6b-d3Q",
    authDomain: "evchargingapp-d7793.firebaseapp.com",
    projectId: "evchargingapp-d7793",
    storageBucket: "evchargingapp-d7793.firebasestorage.app",
    messagingSenderId: "634987147703",
    appId: "1:634987147703:web:5397297414be20ac093832",
    measurementId: "G-QZHYZWT1KZ"
  };

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.database();

// Login
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    auth.signInWithEmailAndPassword(email, password)
      .then(() => window.location.href = 'dashboard.html')
      .catch(err => alert(err.message));
  });
}

// Register
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    auth.createUserWithEmailAndPassword(email, password)
      .then(() => window.location.href = 'dashboard.html')
      .catch(err => alert(err.message));
  });
}

// Logout
function logout() {
  auth.signOut().then(() => window.location.href = 'login.html');
}

// Booking List
const bookingList = document.getElementById('bookingList');
if (bookingList) {
  auth.onAuthStateChanged(user => {
    if (user) {
      db.ref('bookings/' + user.uid).on('value', snapshot => {
        bookingList.innerHTML = '';
        snapshot.forEach(child => {
          const li = document.createElement('li');
          li.textContent = `Station: ${child.val().station}, Time: ${child.val().time}`;
          bookingList.appendChild(li);
        });
      });
    } else {
      window.location.href = 'login.html';
    }
  });
}

// Map Initialization
let selectedStation = null;
function initMap() {
  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 13,
    center: { lat: 12.9716, lng: 77.5946 },
  });

  const stations = [
    { name: "EV Station 1", lat: 12.9716, lng: 77.5946 },
    { name: "EV Station 2", lat: 12.9756, lng: 77.5996 }
  ];

  stations.forEach(station => {
    const marker = new google.maps.Marker({
      position: { lat: station.lat, lng: station.lng },
      map: map,
      title: station.name
    });

    marker.addListener("click", () => {
      selectedStation = station.name;
      document.getElementById("stationName").textContent = station.name;
      document.getElementById("bookingModal").style.display = "block";
    });
  });
}

function closeModal() {
  document.getElementById("bookingModal").style.display = "none";
}

function submitBooking() {
  const time = document.getElementById("bookingTime").value;
  const user = auth.currentUser;
  if (user && selectedStation && time) {
    db.ref('bookings/' + user.uid).push({
      station: selectedStation,
      time: time
    }).then(() => {
      alert("Booking confirmed!");
      closeModal();
    });
  } else {
    alert("Please enter a valid time.");
  }
}


