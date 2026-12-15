
// ======================================
// EDUMANAGE - STUDENT MANAGEMENT SYSTEM
// ======================================

// Get saved students from browser storage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Save students
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// ======================================
// DASHBOARD STATISTICS
// ======================================

function updateDashboard() {
    const total = document.getElementById("totalStudents");
    const active = document.getElementById("activeStudents");
    const inactive = document.getElementById("inactiveStudents");

    if (total) {
        total.textContent = students.length;
    }

    if (active) {
        active.textContent = students.filter(
            student => student.status === "Active"
        ).length;
    }

    if (inactive) {
        inactive.textContent = students.filter(
            student => student.status === "Inactive"
        ).length;
    }
}

// ======================================
// STUDENT REGISTRATION AND EDITING
// ======================================

const studentForm = document.getElementById("studentForm");

if (studentForm) {

    const studentId = document.getElementById("studentId");
    const studentName = document.getElementById("studentName");
    const regNumber = document.getElementById("regNumber");
    const studentEmail = document.getElementById("studentEmail");
    const studentCourse = document.getElementById("studentCourse");
    const studentGender = document.getElementById("studentGender");
    const studentStatus = document.getElementById("studentStatus");

    const saveButton = document.getElementById("saveButton");
    const cancelEdit = document.getElementById("cancelEdit");
    const formTitle = document.getElementById("formTitle");

    // Register or update student
    studentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const id = studentId.value;

        const registration = regNumber.value.trim().toUpperCase();

        const duplicate = students.some(student =>
            student.regNumber.toUpperCase() === registration &&
            String(student.id) !== id
        );

        if (duplicate) {
            alert("This registration number already exists!");
            return;
        }

        const student = {
            id: id || Date.now().toString(),
            name: studentName.value.trim(),
            regNumber: registration,
            email: studentEmail.value.trim(),
            course: studentCourse.value,
            gender: studentGender.value,
            status: studentStatus.value
        };

        if (id) {
            students = students.map(oldStudent =>
                String(oldStudent.id) === id ? student : oldStudent
            );

            alert("Student updated successfully!");
        } else {
            students.push(student);
            alert("Student registered successfully!");
        }

        saveStudents();
        studentForm.reset();
        resetForm();
        displayStudents();
        updateDashboard();
    });

    // Reset registration form
    function resetForm() {
        studentId.value = "";
        formTitle.textContent = "Register New Student";
        saveButton.textContent = "+ Register Student";
        cancelEdit.hidden = true;
    }

    // Cancel editing
    cancelEdit.addEventListener("click", function() {
        studentForm.reset();
        resetForm();
    });

    // Edit student
    window.editStudent = function(id) {
        const student = students.find(
            item => String(item.id) === String(id)
        );

        if (!student) return;

        studentId.value = student.id;
        studentName.value = student.name;
        regNumber.value = student.regNumber;
        studentEmail.value = student.email;
        studentCourse.value = student.course;
        studentGender.value = student.gender;
        studentStatus.value = student.status;

        formTitle.textContent = "Update Student Information";
        saveButton.textContent = "Save Changes";
        cancelEdit.hidden = false;

        studentForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    };

    // Delete student
    window.deleteStudent = function(id) {
        const student = students.find(
            item => String(item.id) === String(id)
        );

        if (!student) return;

        const confirmDelete = confirm(
            "Are you sure you want to delete " + student.name + "?"
        );

        if (confirmDelete) {
            students = students.filter(
                item => String(item.id) !== String(id)
            );

            saveStudents();

            studentForm.reset();
            resetForm();
            displayStudents();
            updateDashboard();

            alert("Student deleted successfully!");
        }
    };

    // Search students
    const searchStudent = document.getElementById("searchStudent");

    searchStudent.addEventListener("input", displayStudents);

    // Display students in table
    function displayStudents() {
        const table = document.getElementById("studentTable");
        const studentCount = document.getElementById("studentCount");

        const searchText = searchStudent.value.toLowerCase().trim();

        const filteredStudents = students.filter(student =>
            student.name.toLowerCase().includes(searchText) ||
            student.regNumber.toLowerCase().includes(searchText) ||
            student.course.toLowerCase().includes(searchText)
        );

        table.replaceChildren();

        filteredStudents.forEach(student => {
            const row = document.createElement("tr");

            const values = [
                student.regNumber,
                student.name,
                student.email,
                student.course,
                student.gender
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const statusCell = document.createElement("td");
            const statusBadge = document.createElement("span");

            statusBadge.className = student.status === "Active"
                ? "status status-active"
                : "status status-inactive";

            statusBadge.textContent = student.status;
            statusCell.appendChild(statusBadge);
            row.appendChild(statusCell);

            const actionCell = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.className = "action-btn edit-btn";
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () =>
                window.editStudent(student.id)
            );

            const deleteButton = document.createElement("button");
            deleteButton.className = "action-btn delete-btn";
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () =>
                window.deleteStudent(student.id)
            );

            actionCell.append(editButton, deleteButton);
            row.appendChild(actionCell);

            table.appendChild(row);
        });

        studentCount.textContent =
            filteredStudents.length + " student(s) found";

        if (filteredStudents.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 7;
            cell.textContent = "No students found.";
            cell.style.textAlign = "center";
            cell.style.padding = "25px";

            row.appendChild(cell);
            table.appendChild(row);
        }
    }

    displayStudents();
}

// ======================================
// CONTACT FORM
// ======================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();

        const feedback = document.getElementById("contactFeedback");

        feedback.textContent =
            "Thank you, " + name + "! Your message has been recorded in this demo.";

        feedback.style.color = "#16a36a";

        contactForm.reset();
    });
}

// Update dashboard on every page
updateDashboard();
