const form = document.getElementById("attendanceForm");
const attendanceList = document.getElementById("attendanceList");

// Load saved data on page load
document.addEventListener("DOMContentLoaded", () => {
    const savedData = JSON.parse(localStorage.getItem("attendanceData")) || [];
    savedData.forEach(student => addRow(student.name, student.status));
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const studentName = document.getElementById("studentName").value.trim();
    if (studentName === "") return;

    addRow(studentName, "Absent"); // default status
    saveData();

    document.getElementById("studentName").value = "";
});

// Function to add a row
function addRow(name, status) {
    const row = document.createElement("tr");

    // Student name column
    const nameCol = document.createElement("td");
    nameCol.textContent = name;

    // Attendance column
    const attendanceCol = document.createElement("td");
    attendanceCol.textContent = status;

    // Actions column
    const actionsCol = document.createElement("td");

    // Mark Present Button
    const presentButton = document.createElement("button");
    presentButton.textContent = "Mark Present";
    presentButton.className = "mark-present";
    presentButton.addEventListener("click", () => {
        attendanceCol.textContent = "Present";
        saveData();
    });

    // Mark Absent Button
    const absentButton = document.createElement("button");
    absentButton.textContent = "Mark Absent";
    absentButton.className = "mark-absent";
    absentButton.addEventListener("click", () => {
        attendanceCol.textContent = "Absent";
        saveData();
    });

    // Delete Button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete";
    deleteButton.addEventListener("click", () => {
        row.remove();
        saveData();
    });

    // Append buttons
    actionsCol.appendChild(presentButton);
    actionsCol.appendChild(absentButton);
    actionsCol.appendChild(deleteButton);

    // Append row
    row.appendChild(nameCol);
    row.appendChild(attendanceCol);
    row.appendChild(actionsCol);
    attendanceList.appendChild(row);
}

// Save current data to localStorage
function saveData() {
    const rows = attendanceList.querySelectorAll("tr");
    const data = [];

    rows.forEach(row => {
        const name = row.children[0].textContent;
        const status = row.children[1].textContent;
        data.push({ name, status });
    });

    localStorage.setItem("attendanceData", JSON.stringify(data));
}
