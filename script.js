let students = [];

function addStudent() {
  const name = document.getElementById("studentName").value.trim();
  const roll = document.getElementById("rollNumber").value.trim();

  if (name === "" || roll === "") {
    alert("Please enter both name and roll number.");
    return;
  }

  // Prevent duplicate roll numbers
  if (students.some(s => s.roll === roll)) {
    alert("Roll number already exists!");
    return;
  }

  students.push({ roll, name });
  document.getElementById("studentName").value = "";
  document.getElementById("rollNumber").value = "";
  displayStudents();
}

function displayStudents() {
  const tbody = document.getElementById("studentTable").getElementsByTagName("tbody")[0];
  tbody.innerHTML = "";

  students.forEach((student, index) => {
    const row = tbody.insertRow();
    row.insertCell(0).textContent = student.roll;
    row.insertCell(1).textContent = student.name;

    const actionCell = row.insertCell(2);
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Remove";
    deleteBtn.onclick = () => removeStudent(index);
    actionCell.appendChild(deleteBtn);
  });
}

function removeStudent(index) {
  students.splice(index, 1);
  displayStudents();
}
