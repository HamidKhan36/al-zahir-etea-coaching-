const auth = firebase.auth();
const db = firebase.firestore();

// Logout
document.getElementById('logout')?.addEventListener('click', () => {
  auth.signOut().then(() => { window.location.href = 'index.html'; });
});

// Student Dashboard
window.addEventListener('DOMContentLoaded', async () => {
  const user = auth.currentUser;
  if(!user) window.location.href = 'index.html';

  const studentDoc = await db.collection('students').doc(user.uid).get();
  if(studentDoc.exists){
    const student = studentDoc.data();
    document.getElementById('dashboard').innerHTML = `
      <h2>${student.name}</h2>
      <p>Class: ${student.class}</p>
    `;
  }

  // Attendance
  const attendanceSnapshot = await db.collection('attendance').where('studentId','==',user.uid).get();
  let presentDays = 0;
  attendanceSnapshot.forEach(doc => { if(doc.data().status==='Present') presentDays++; });
  document.getElementById('dashboard').innerHTML += `<p>Attendance: ${presentDays} days</p>`;

  // Fees
  const feesSnapshot = await db.collection('fees').where('studentId','==',user.uid).get();
  let totalPaid = 0;
  feesSnapshot.forEach(doc => { if(doc.data().status==='Paid') totalPaid += doc.data().amount; });
  document.getElementById('dashboard').innerHTML += `<p>Fees Paid: ${totalPaid}</p>`;

  // Timetable
  const timetableSnapshot = await db.collection('timetable').where('class','==',student.class).get();
  let timetableHTML = '<h3>Timetable:</h3><ul>';
  timetableSnapshot.forEach(doc => { timetableHTML += `<li>${doc.data().day}: ${doc.data().subject} (${doc.data().startTime} - ${doc.data().endTime})</li>`; });
  timetableHTML += '</ul>';
  document.getElementById('dashboard').innerHTML += timetableHTML;

  // Exams/Results
  const examsSnapshot = await db.collection('exams').where('class','==',student.class).get();
  let resultsHTML = '<h3>Results:</h3><ul>';
  examsSnapshot.forEach(doc => { resultsHTML += `<li>${doc.data().examName}: ${doc.data().marks[user.uid] || 'N/A'}</li>`; });
  resultsHTML += '</ul>';
  document.getElementById('dashboard').innerHTML += resultsHTML;

  // Announcements
  const announceSnapshot = await db.collection('announcements').where('scope','in',['All',student.class]).get();
  let announceHTML = '<h3>Announcements:</h3><ul>';
  announceSnapshot.forEach(doc => { announceHTML += `<li>${doc.data().title}: ${doc.data().message}</li>`; });
  announceHTML += '</ul>';
  document.getElementById('dashboard').innerHTML += announceHTML;
});