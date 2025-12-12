// Firebase Config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// Login
const btnLogin = document.getElementById('btnLogin');
btnLogin.addEventListener('click', async () => {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  try {
    const user = await auth.signInWithEmailAndPassword(email, password);
    const idToken = await user.user.getIdTokenResult();
    const isAdmin = idToken.claims.admin === true;
    if(isAdmin) window.location.href = 'admin.html';
    else window.location.href = 'student.html';
  } catch(err) {
    document.getElementById('msg').innerText = err.message;
  }
});