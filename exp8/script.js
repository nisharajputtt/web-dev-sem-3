
let students = [
    {id: 1, name: "Aman", age: 21, course: "CSE"},
    {id: 2, name: "Priya", age: 19, course: "IT"},
    {id: 3, name: "Rahul", age: 22, course: "CSE"},
    {id: 4, name: "Sneha", age: 20, course: "ECE"},
    {id: 5, name: "Rohan", age: 23, course: "IT"}
];

let selectedId = null;

// CREATE
function addStudent() {
    let name = document.getElementById("name").value;
    let age = Number(document.getElementById("age").value);
    let course = document.getElementById("course").value;

    if (!name || !age || !course) {
        alert("Please enter all details");
        return;
    }

    let student = {
        id: Date.now(),
        name: name,
        age: age,
        course: course
    };

    students.push(student);
    clearFields();
    showStudents();
}

// READ
function showStudents(data = students) {
    let output = `
        <table>
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Course</th>
            <th>Action</th>
        </tr>`;

    data.forEach(student => {
        output += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>
            <td>
                <button onclick="selectStudent(${student.id})">
                    Edit
                </button>
                <button class="delete"
                onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        </tr>`;
    });

    output += "</table>";
    document.getElementById("result").innerHTML = output;
}

// FIND STUDENTS OLDER THAN 20
function findOlderStudents() {
    let result = students.filter(student => student.age > 20);
    showStudents(result);
}

// SELECT STUDENT
function selectStudent(id) {
    let student = students.find(s => s.id === id);

    selectedId = id;

    document.getElementById("name").value = student.name;
    document.getElementById("age").value = student.age;
    document.getElementById("course").value = student.course;
}

// UPDATE
function updateStudent() {
    if (selectedId === null) {
        alert("Select a student first");
        return;
    }

    let student = students.find(s => s.id === selectedId);

    student.name = document.getElementById("name").value;
    student.age = Number(document.getElementById("age").value);
    student.course = document.getElementById("course").value;

    selectedId = null;
    clearFields();
    showStudents();
}

// DELETE
function deleteStudent(id) {
    students = students.filter(student => student.id !== id);
    showStudents();
}

// CLEAR INPUT FIELDS
function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
}

// Display initial records
showStudents();
