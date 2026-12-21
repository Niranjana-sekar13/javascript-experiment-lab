
// Store student records in an array
let students = [];

// Generate unique student IDs
let nextId = 1;


// Function to calculate grade
function getGrade(mark) {

    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";

    return "Needs practice";
}


// Function to add a student
function addStudent() {

    let name = document.getElementById("name").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let markValue = document.getElementById("mark").value;

    let mark = Number(markValue);

    if (name === "" || subject === "" || markValue === "") {
        alert("Please fill all fields");
        return;
    }

    if (!Number.isFinite(mark) || mark < 0 || mark > 100) {
        alert("Enter a mark between 0 and 100");
        return;
    }

    let student = {
        id: nextId++,
        name: name,
        subject: subject,
        mark: mark
    };

    students.push(student);

    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("mark").value = "";
}


// Function to display students
function displayStudents() {

    let table = document.querySelector("table");

    table.innerHTML = `
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Subject</th>
            <th>Mark</th>
            <th>Grade</th>
            <th>Action</th>
        </tr>
    `;

    students.forEach(function(student) {

        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.subject}</td>
                <td>${student.mark}</td>
                <td>${getGrade(student.mark)}</td>
                <td>
                    <button onclick="deleteStudent(${student.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

    calculateStatistics();
}


// Function to search students
function searchStudent() {

    let query = document.getElementById("search").value;

    query = query.trim().toLowerCase();

    let result = students.filter(function(student) {

        return student.name.toLowerCase().includes(query) ||
               student.subject.toLowerCase().includes(query);

    });

    displayResults(result);
}


// Function to display search results
function displayResults(records) {

    let table = document.querySelector("table");

    table.innerHTML = `
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Subject</th>
            <th>Mark</th>
            <th>Grade</th>
            <th>Action</th>
        </tr>
    `;

    records.forEach(function(student) {

        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.subject}</td>
                <td>${student.mark}</td>
                <td>${getGrade(student.mark)}</td>
                <td>
                    <button onclick="deleteStudent(${student.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

    if (records.length === 0) {
        table.innerHTML += `
            <tr>
                <td colspan="6">No students found</td>
            </tr>
        `;
    }
}


// Function to delete a student
function deleteStudent(id) {

    students = students.filter(function(student) {
        return student.id !== id;
    });

    displayStudents();
}


// Function to calculate statistics
function calculateStatistics() {

    let count = students.length;

    document.getElementById("count").innerHTML =
        "Total Students: " + count;

    if (count === 0) {

        document.getElementById("average").innerHTML =
            "Average Mark: 0";

        document.getElementById("highest").innerHTML =
            "Highest Mark: 0";

        return;
    }

    // Calculate total using reduce()
    let total = students.reduce(function(sum, student) {
        return sum + student.mark;
    }, 0);

    // Calculate average
    let average = total / count;

    // Find highest mark
    let highest = Math.max(...students.map(function(student) {
        return student.mark;
    }));

    document.getElementById("average").innerHTML =
        "Average Mark: " + average.toFixed(2);

    document.getElementById("highest").innerHTML =
        "Highest Mark: " + highest;
}


// Display initial records
displayStudents();

// Function to export student records as JSON
function exportJSON() {
    const jsonText = JSON.stringify(students, null, 2);

    const blob = new Blob([jsonText], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "students.json";
    link.click();

    URL.revokeObjectURL(url);

    alert("Student records exported successfully!");
}


// Function to import student records from JSON
async function importJSON() {

    const fileInput = document.getElementById("importFile");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select a JSON file");
        return;
    }

    try {
        const text = await file.text();

        const records = JSON.parse(text);

        if (!Array.isArray(records)) {
            throw new Error("Invalid file format");
        }

        const validRecords = records.every(function(student) {
            return student &&
                Number.isInteger(student.id) &&
                typeof student.name === "string" &&
                student.name.trim() !== "" &&
                typeof student.subject === "string" &&
                student.subject.trim() !== "" &&
                typeof student.mark === "number" &&
                Number.isFinite(student.mark) &&
                student.mark >= 0 &&
                student.mark <= 100;
        });

        if (!validRecords) {
            throw new Error("Invalid student records");
        }

        students = records;

        nextId = students.reduce(function(max, student) {
            return Math.max(max, student.id);
        }, 0) + 1;

        displayStudents();

        alert("Student records imported successfully!");

    } catch (error) {
        alert("Import failed: " + error.message);
    }

    fileInput.value = "";
}

