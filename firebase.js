<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyByHuywhzQVWZJUs43uCQLfrvMEGgV8pMI",
    authDomain: "gestor-comercial-3bc82.firebaseapp.com",
    projectId: "gestor-comercial-3bc82",
    storageBucket: "gestor-comercial-3bc82.firebasestorage.app",
    messagingSenderId: "455332641464",
    appId: "1:455332641464:web:2d0eec6733b4d55475124d",
    measurementId: "G-YJ0Y95ZGD9"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>
