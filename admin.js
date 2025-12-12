const auth = firebase.auth();
const db = firebase.firestore();

// Logout
document.getElementById('logout')?.addEventListener('click', () => {
  auth.signOut().then(() => { window.location.href = 'index.html'; });
});

// Dashboard Example
window.addEventListener('DOMContentLoaded', async () => {
  if(document.getElementById('dashboard')){
    const studentSnapshot = await db.collection('students').get();
    const totalStudents = studentSnapshot.size;
    document.getElementById('dashboard').innerHTML += `<p>Total Students: ${totalStudents}</p>`;

    // Example Chart
    const canvas = document.createElement('canvas');
    document.getElementById('dashboard').appendChild(canvas);
    new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ['Class 6', 'Class 7'],
        datasets: [{
          label: 'Students',
          data: [12, 15],
          backgroundColor: '#0d6efd'
        }]
      }
    });
  }
});

// CRUD Example for Students
async function addStudent(student){
  await db.collection('students').add(student);
}

async function getStudents(){
  return await db.collection('students').get();
}

async function updateStudent(id, data){
  await db.collection('students').doc(id).update(data);
}

async function deleteStudent(id){
  await db.collection('students').doc(id).delete();
}

// Similarly, add CRUD functions for attendance, fees, timetable, announcements, exams