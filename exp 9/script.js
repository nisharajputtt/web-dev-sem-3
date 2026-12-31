
let students = [
    {id: 1, name: "Aman", age: 21, course: "CSE"},
    {id: 2, name: "Priya", age: 19, course: "IT"},
    {id: 3, name: "Rahul", age: 22, course: "CSE"}
];

let nextId = 4;

function showResponse(data) {
    document.getElementById("output").textContent =
        JSON.stringify(data, null, 2);
}

// POST - Add Student
function addStudent() {
    let student = {
        id: nextId++,
        name: document.getElementById("name").value,
        age: Number(document.getElementById("age").value),
        course: document.getElementById("course").value
    };

    if (!student.name || !student.age || !student.course) {
        alert("Enter all student details");
        return;
    }

    students.push(student);

    showResponse({
        status: 201,
        message: "Student added successfully",
        data: student
    });
}

// GET - All Students
function getStudents() {
    showResponse({
        status: 200,
        data: students
    });
}

// GET - Student By ID
function getStudentById() {
    let id = Number(document.getElementById("studentId").value);
    let student = students.find(s => s.id === id);

    showResponse(student ? {
        status: 200,
        data: student
    } : {
        status: 404,
        message: "Student not found"
    });
}

// PUT - Update Student
function updateStudent() {
    let id = Number(document.getElementById("studentId").value);
    let student = students.find(s => s.id === id);

    if (!student) {
        showResponse({
            status: 404,
            message: "Student not found"
        });
        return;
    }

    let name = document.getElementById("name").value;
    let age = Number(document.getElementById("age").value);
    let course = document.getElementById("course").value;

    if (!name || !age || !course) {
        alert("Enter all updated details");
        return;
    }

    student.name = name;
    student.age = age;
    student.course = course;

    showResponse({
        status: 200,
        message: "Student updated successfully",
        data: student
    });
}

// DELETE - Delete Student
function deleteStudent() {
    let id = Number(document.getElementById("studentId").value);
    let student = students.find(s => s.id === id);

    if (!student) {
        showResponse({
            status: 404,
            message: "Student not found"
        });
        return;
    }

    students = students.filter(s => s.id !== id);

    showResponse({
        status: 200,
        message: "Student deleted successfully"
    });
}
