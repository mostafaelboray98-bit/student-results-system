// =================================
// 1. Student Class
// =================================

class Student {

    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        if (!name || !name.trim()) {
            throw new Error("Please enter student name.");
        }

        this.name = name.trim();

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;

    }

    set grade1(value) {
        if (value === "" || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("Subject 1 must be between 0 and 100.");
        }
        this.#grade1 = Number(value);
    }

    get grade1() {
        return this.#grade1;
    }

    set grade2(value) {
        if (value === "" || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("Subject 2 must be between 0 and 100.");
        }
        this.#grade2 = Number(value);
    }

    get grade2() {
        return this.#grade2;
    }

    set grade3(value) {
        if (value === "" || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("Subject 3 must be between 0 and 100.");
        }
        this.#grade3 = Number(value);
    }

    get grade3() {
        return this.#grade3;
    }

    set attendance(value) {
        if (value === "" || !Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 100) {
            throw new Error("Attendance must be between 0 and 100.");
        }
        this.#attendance = Number(value);
    }

    get attendance() {
        return this.#attendance;
    }

    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }

}


// =================================
// 2. Students Array
// =================================

let studentsList = [];


// =================================
// 3. Get HTML Elements
// =================================

const studentForm = document.getElementById("studentForm");

const studentName = document.getElementById("studentName");

const grade1 = document.getElementById("grade1");

const grade2 = document.getElementById("grade2");

const grade3 = document.getElementById("grade3");

const attendance = document.getElementById("attendance");

const studentsContainer = document.getElementById("studentsContainer");

const errorBox = document.getElementById("errorBox");

const mercyBtn = document.getElementById("mercyBtn");

const reportBox = document.getElementById("reportBox");


// =================================
// 4. Add Student
// =================================

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    try {

        errorBox.classList.add("d-none");

        const student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        displayStudents();

        studentForm.reset();

        reportBox.innerHTML = "<p>Student added successfully.</p>";

    } catch(error) {

        errorBox.textContent = error.message;

        errorBox.classList.remove("d-none");

    }

});


// =================================
// 5. Display Students
// =================================

function displayStudents() {

    studentsContainer.innerHTML = "";

    studentsList.forEach(function(student, index) {

        studentsContainer.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.average.toFixed(2)}</td>
                <td>${student.attendance}%</td>
            </tr>
        `;

    });

}


// =================================
// 6. Mercy Committee
// =================================

mercyBtn.addEventListener("click", function() {

    if (studentsList.length === 0) {

        reportBox.innerHTML = `
            <div class="alert alert-warning">
                Please add students first.
            </div>
        `;

        return;

    }


    // FILTER

    const strugglingStudents = studentsList.filter(function(student) {

        return student.average >= 40 && student.average <= 49;

    });


    if (strugglingStudents.length === 0) {

        reportBox.innerHTML = `
            <div class="alert alert-info">
                No struggling students found.
            </div>
        `;

        return;

    }


    // MAP

    const updatedStudents = strugglingStudents.map(function(student) {

        return {

            name: student.name,

            oldAverage: student.average,

            newAverage: student.average + 5

        };

    });


    // REDUCE

    const totalAverage = updatedStudents.reduce(function(total, student) {

        return total + student.newAverage;

    }, 0);


    const generalAverage = updatedStudents.length > 0
        ? totalAverage / updatedStudents.length
        : 0;


    // DISPLAY REPORT

    let studentsHTML = "";

    updatedStudents.forEach(function(student, index) {

        studentsHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.oldAverage.toFixed(2)}</td>
                <td>${student.newAverage.toFixed(2)}</td>
            </tr>
        `;

    });


    reportBox.innerHTML = `

        <h5 class="mb-3">Mercy Committee Report</h5>

        <div class="alert alert-success">
            Number of struggling students:
            <strong>${updatedStudents.length}</strong>
        </div>

        <table class="table table-bordered">

            <thead>
                <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Old Average</th>
                    <th>New Average</th>
                </tr>
            </thead>

            <tbody>
                ${studentsHTML}
            </tbody>

        </table>

        <div class="alert alert-primary">
            General Average After Mercy:
            <strong>${generalAverage.toFixed(2)}</strong>
        </div>

    `;

});


// =================================
// 7. Test JavaScript
// =================================

console.log("Student Results System is working!");
alert("JavaScript is working!");