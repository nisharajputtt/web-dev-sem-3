
const STORAGE_KEY = "assignment5_students";

let students = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [
    {
        id: 1,
        name: "Aarav Sharma",
        email: "aarav@gmail.com",
        age: 20,
        course: "B.Tech CSE",
        enrollmentDate: "2026-08-01"
    },
    {
        id: 2,
        name: "Meera Singh",
        email: "meera@gmail.com",
        age: 21,
        course: "B.Tech IT",
        enrollmentDate: "2026-08-02"
    }
];

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function renderStudents(data = students) {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    data.forEach(student => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${escapeHTML(student.name)}</td>
            <td>${escapeHTML(student.email)}</td>
            <td>${student.age}</td>
            <td>${escapeHTML(student.course)}</td>
            <td>${student.enrollmentDate}</td>
            <td>
                <button class="edit" data-edit="${student.id}">
                    Edit
                </button>
                <button class="delete" data-delete="${student.id}">
                    Delete
                </button>
            </td>
        `;

        table.appendChild(row);
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// POST /students
function addStudent(data) {
    if (students.some(s =>
        s.email.toLowerCase() === data.email.toLowerCase()
    )) {
        return {
            status: 400,
            message: "Email already exists"
        };
    }

    const student = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        ...data,
        enrollmentDate: new Date().toISOString().slice(0, 10)
    };

    students.push(student);
    saveData();
    renderStudents();

    return {
        status: 201,
        message: "Student created successfully",
        student
    };
}

// GET /students
function getStudents(minAge = null) {
    const result = minAge === null
        ? students
        : students.filter(s => s.age >= minAge);

    return {
        status: 200,
        students: result
    };
}

// GET /students/:id
function getStudentById(id) {
    const student = students.find(s => s.id === Number(id));

    if (!student) {
        return {
            status: 404,
            message: "Student not found"
        };
    }

    return {
        status: 200,
        student
    };
}

// PUT /students/:id
function updateStudent(id, data) {
    const student = students.find(s => s.id === Number(id));

    if (!student) {
        return {
            status: 404,
            message: "Student not found"
        };
    }

    const duplicateEmail = students.some(s =>
        s.id !== student.id &&
        s.email.toLowerCase() === data.email.toLowerCase()
    );

    if (duplicateEmail) {
        return {
            status: 400,
            message: "Email already exists"
        };
    }

    Object.assign(student, data);

    saveData();
    renderStudents();

    return {
        status: 200,
        message: "Student updated successfully",
        student
    };
}

// DELETE /students/:id
function deleteStudent(id) {
    const index = students.findIndex(s => s.id === Number(id));

    if (index === -1) {
        return {
            status: 404,
            message: "Student not found"
        };
    }

    const deleted = students.splice(index, 1)[0];

    saveData();
    renderStudents();

    return {
        status: 200,
        message: "Student deleted successfully",
        student: deleted
    };
}

// Add or update using form
document.getElementById("studentForm")
    .addEventListener("submit", function(event) {
        event.preventDefault();

        const data = {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            age: Number(document.getElementById("age").value),
            course: document.getElementById("course").value.trim()
        };

        if (
            !data.name ||
            !data.email ||
            !data.course ||
            !Number.isInteger(data.age) ||
            data.age < 18
        ) {
            showMessage("Please enter valid details. Age must be at least 18.", true);
            return;
        }

        const id = document.getElementById("studentId").value;

        const result = id
            ? updateStudent(id, data)
            : addStudent(data);

        showMessage(result.message, result.status >= 400);

        if (result.status < 400) {
            clearForm();
        }
    });

function showMessage(text, error = false) {
    const message = document.getElementById("message");
    message.textContent = text;
    message.style.color = error ? "red" : "green";
}

function clearForm() {
    document.getElementById("studentForm").reset();
    document.getElementById("studentId").value = "";
    document.getElementById("formTitle").textContent = "Add New Student";
    document.getElementById("submitBtn").textContent = "Add Student";
}

document.getElementById("clearBtn").addEventListener("click", clearForm);

// Edit and delete buttons
document.getElementById("studentTable").addEventListener("click", event => {
    const editId = event.target.dataset.edit;
    const deleteId = event.target.dataset.delete;

    if (editId) {
        const student = students.find(s => s.id === Number(editId));

        if (!student) return;

        document.getElementById("studentId").value = student.id;
        document.getElementById("name").value = student.name;
        document.getElementById("email").value = student.email;
        document.getElementById("age").value = student.age;
        document.getElementById("course").value = student.course;

        document.getElementById("formTitle").textContent = "Update Student";
        document.getElementById("submitBtn").textContent = "Update Student";
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (deleteId && confirm("Delete this student?")) {
        const result = deleteStudent(deleteId);
        showMessage(result.message);
    }
});

// Filter students by age
document.getElementById("filterBtn").addEventListener("click", () => {
    const value = document.getElementById("minAge").value;

    if (value === "") {
        renderStudents();
        return;
    }

    renderStudents(getStudents(Number(value)).students);
});

document.getElementById("showAllBtn").addEventListener("click", () => {
    document.getElementById("minAge").value = "";
    renderStudents();
});

// API request simulator
document.getElementById("sendBtn").addEventListener("click", () => {
    const method = document.getElementById("method").value;
    const route = document.getElementById("route").value;
    const id = document.getElementById("routeId").value.trim();

    let result;

    if (route === "/students") {
        if (method === "GET") {
            result = getStudents();
        } else {
            result = {
                status: 405,
                message: "Use the student form for POST operations."
            };
        }
    } else if (!id) {
        result = {
            status: 400,
            message: "Please enter a student ID."
        };
    } else if (method === "GET") {
        result = getStudentById(id);
    } else if (method === "DELETE") {
        result = deleteStudent(id);
    } else {
        result = {
            status: 405,
            message: "Use the form to update student details."
        };
    }

    document.getElementById("output").textContent =
        JSON.stringify(result, null, 2);
});

saveData();
renderStudents();
