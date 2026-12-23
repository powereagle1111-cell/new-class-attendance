
"use strict";

/* ==========================================
   ATTENDLY - NEW CLASS ATTENDANCE SYSTEM
   Total students: 39
   Separate storage from the old application
========================================== */

const STUDENTS = [
  { roll: "7360115", name: "Jayantha G" },
  { roll: "7360202", name: "Ajay K" },
  { roll: "7360206", name: "Chethan kumar SG" },
  { roll: "7360207", name: "Darshan K S" },
  { roll: "7360208", name: "DHANUSH GOWDA" },
  { roll: "7360209", name: "Dinesh N" },
  { roll: "7360211", name: "Gowtham M" },
  { roll: "7360212", name: "Gunashekar N D" },
  { roll: "7360216", name: "Hithesh" },
  { roll: "7360217", name: "Jayantha B" },
  { roll: "7360218", name: "Kiran Y T" },
  { roll: "7360220", name: "Lakshmi M" },
  { roll: "7360222", name: "Mahalakshmi veeresh jolad" },
  { roll: "7360224", name: "Manasa" },
  { roll: "7360228", name: "Nakul gowda" },
  { roll: "7360229", name: "Nandan Kumar SD" },
  { roll: "7360232", name: "Nithin gowda M G" },
  { roll: "7360234", name: "Poshak aradhya B V" },
  { roll: "7360236", name: "Punith kumar R" },
  { roll: "7360239", name: "Raju N S" },
  { roll: "7360242", name: "Rohith HN" },
  { roll: "7360243", name: "Sanjay c" },
  { roll: "7360244", name: "Santhosha A" },
  { roll: "7360246", name: "Shahzim Baig" },
  { roll: "7360248", name: "Shobhitha B S" },
  { roll: "7360249", name: "Shreyas" },
  { roll: "7360250", name: "Sinchana" },
  { roll: "7360253", name: "Vidyashree" },
  { roll: "7360254", name: "Vijay kumar" },
  { roll: "7360255", name: "Vinay S" },
  { roll: "7360256", name: "Yashavanth" },
  { roll: "7360257", name: "Yashwanth" },
  { roll: "7360258", name: "Yashwanth S k" },
  { roll: "7360260", name: "Yogesha H S" },
  { roll: "7360261", name: "Aravinda" },
  { roll: "7360262", name: "Karthik U" },
  { roll: "7360263", name: "Manoj kumar" },
  { roll: "7360264", name: "Mohan" },
  { roll: "7360104", name: "Bhagvanth Gowda" }
];

const STORAGE_KEY = "newClassAttendance_v1";

let currentIndex = 0;
let currentMode = "sequential";
let attendance = {};
let currentDate = getLocalDateString();

/* ==========================================
   BASIC HELPERS
========================================== */

function getLocalDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDate(dateString) {
  const date = new Date(dateString + "T00:00:00");

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  const weekday = date.toLocaleDateString("en-IN", {
    weekday: "long"
  });

  return `${day}/${month}/${year}, ${weekday}`;
}

function getElement(id) {
  return document.getElementById(id);
}

function saveAttendance() {
  try {
    const allRecords = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "{}"
    );

    allRecords[currentDate] = attendance;

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(allRecords)
    );
  } catch (error) {
    console.error("Unable to save attendance:", error);
    alert("Unable to save attendance. Please check browser storage.");
  }
}

function loadAttendance() {
  try {
    const allRecords = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "{}"
    );

    attendance = allRecords[currentDate] || {};
  } catch (error) {
    console.error("Unable to load attendance:", error);
    attendance = {};
  }
}

function getStatus(student) {
  return attendance[student.roll] || "pending";
}

function getCounts() {
  let present = 0;
  let absent = 0;
  let pending = 0;

  STUDENTS.forEach(student => {
    const status = getStatus(student);

    if (status === "present") present++;
    else if (status === "absent") absent++;
    else pending++;
  });

  return { present, absent, pending };
}

/* ==========================================
   DATE
========================================== */

function updateDateDisplay() {
  getElement("dateDayText").textContent =
    formatDate(currentDate);

  getElement("attendanceDate").value = currentDate;
}

function changeDate(date) {
  if (!date) return;

  currentDate = date;
  loadAttendance();

  currentIndex = findNextUnmarked(-1);
  if (currentIndex === -1) currentIndex = 0;

  renderAll();
}

/* ==========================================
   ATTENDANCE STATISTICS
========================================== */

function renderStats() {
  const counts = getCounts();
  const total = STUDENTS.length;
  const completed = counts.present + counts.absent;
  const percentage = Math.round((completed / total) * 100);

  getElement("totalCount").textContent = total;
  getElement("presentCount").textContent = counts.present;
  getElement("absentCount").textContent = counts.absent;
  getElement("unmarkedCount").textContent = counts.pending;

  getElement("presentSmall").textContent = counts.present;
  getElement("attendancePercent").textContent = percentage + "%";

  getElement("progressFill").style.width =
    percentage + "%";
}

/* ==========================================
   STUDENT NAVIGATION
========================================== */

function findNextUnmarked(startIndex) {
  for (let i = startIndex + 1; i < STUDENTS.length; i++) {
    if (getStatus(STUDENTS[i]) === "pending") {
      return i;
    }
  }

  return -1;
}

function renderSequential() {
  const student = STUDENTS[currentIndex];

  if (!student) return;

  const status = getStatus(student);

  getElement("seqPosition").textContent =
    `Student ${currentIndex + 1} of ${STUDENTS.length}`;

  getElement("seqRoll").textContent =
    `REG NO: ${student.roll}`;

  getElement("seqName").textContent = student.name;

  getElement("studentAvatar").textContent =
    student.name.charAt(0).toUpperCase();

  const statusElement = getElement("seqStatus");

  statusElement.className = "student-status";
  statusElement.textContent = status.toUpperCase().replace("-", " ");

  if (status === "present") {
    statusElement.classList.add("present");
  } else if (status === "absent") {
    statusElement.classList.add("absent");
  }

  getElement("seqProgress").style.width =
    ((currentIndex + 1) / STUDENTS.length * 100) + "%";

  getElement("seqBack").disabled = currentIndex === 0;
  getElement("seqPresent").disabled = false;
  getElement("seqAbsent").disabled = false;

  getElement("seqBack").style.opacity =
    currentIndex === 0 ? "0.4" : "1";
}

function setStatus(roll, status, moveNext = false) {
  const student = STUDENTS.find(item => item.roll === roll);

  if (!student) return;

  attendance[roll] = status;
  saveAttendance();

  renderAll();

  if (moveNext) {
    const nextIndex = findNextUnmarked(currentIndex);

    if (nextIndex !== -1) {
      currentIndex = nextIndex;
      renderSequential();
    } else {
      const counts = getCounts();

      if (counts.pending === 0) {
        alert("All students have been marked!");
      } else {
        alert("No more unmarked students ahead. Use Previous to review.");
      }
    }
  }
}

function goPrevious() {
  if (currentIndex > 0) {
    currentIndex--;
    renderSequential();
  }
}

function skipStudent() {
  if (currentIndex < STUDENTS.length - 1) {
    currentIndex++;
    renderSequential();
  } else {
    alert("You have reached the last student.");
  }
}

/* ==========================================
   MANUAL ENTRY
========================================== */

let manualStudent = null;

function renderManual() {
  const input = getElement("rollInput");
  const result = getElement("manualResult");
  const presentButton = getElement("manualPresent");
  const absentButton = getElement("manualAbsent");

  const roll = input.value.trim();

  manualStudent = STUDENTS.find(
    student => student.roll === roll
  ) || null;

  if (!roll) {
    result.textContent =
      "Enter a registration number to find a student.";

    result.className = "manual-result";
  } else if (!manualStudent) {
    result.textContent =
      "Student not found. Check the registration number.";

    result.className = "manual-result";
  } else {
    const status = getStatus(manualStudent);

    result.innerHTML = `
      <strong>${escapeHTML(manualStudent.name)}</strong><br>
      Registration number: ${escapeHTML(manualStudent.roll)}<br>
      Current status:
      <strong>${status.toUpperCase()}</strong>
    `;

    result.className = "manual-result found";
  }

  const disabled = !manualStudent;

  presentButton.disabled = disabled;
  absentButton.disabled = disabled;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function markManual(status) {
  if (!manualStudent) return;

  const roll = manualStudent.roll;

  setStatus(roll, status);

  renderManual();
}

/* ==========================================
   STUDENT LIST
========================================== */

function renderStudentList() {
  const container = getElement("studentList");
  const search = getElement("studentSearch").value
    .trim()
    .toLowerCase();

  const filtered = STUDENTS.filter(student =>
    student.name.toLowerCase().includes(search) ||
    student.roll.includes(search)
  );

  if (filtered.length === 0) {
    container.innerHTML =
      '<p class="manual-result">No matching students found.</p>';
    return;
  }

  container.innerHTML = filtered.map(student => {
    const status = getStatus(student);

    return `
      <div class="student-list-item">
        <div class="list-avatar">
          ${escapeHTML(student.name.charAt(0).toUpperCase())}
        </div>

        <div class="list-student-info">
          <strong>${escapeHTML(student.name)}</strong>
          <span>${escapeHTML(student.roll)}</span>
        </div>

        <span class="list-status ${status}">
          ${status.toUpperCase()}
        </span>
      </div>
    `;
  }).join("");
}

/* ==========================================
   ATTENDANCE REPORT
========================================== */

function getReportData() {
  const present = [];
  const absent = [];

  STUDENTS.forEach(student => {
    const status = getStatus(student);

    if (status === "present") present.push(student);
    if (status === "absent") absent.push(student);
  });

  return { present, absent };
}

function createNumberedList(students) {
  if (students.length === 0) {
    return "No students marked.";
  }

  return students.map((student, index) =>
    `${index + 1}.) ${student.name}`
  ).join("\n");
}

function getFullReport() {
  const { present, absent } = getReportData();
  const counts = getCounts();

  return [
    `Today's (${formatDate(currentDate)}) Attendance Report`,
    "",
    `Total Students: ${STUDENTS.length}`,
    `Present: ${counts.present}`,
    `Absent: ${counts.absent}`,
    `Pending: ${counts.pending}`,
    "",
    "PRESENT LIST",
    createNumberedList(present),
    "",
    "ABSENT LIST",
    createNumberedList(absent)
  ].join("\n");
}

function getPresentReport() {
  const { present } = getReportData();

  return [
    `Present List - ${formatDate(currentDate)}`,
    `Total Present: ${present.length}`,
    "",
    createNumberedList(present)
  ].join("\n");
}

function getAbsentReport() {
  const { absent } = getReportData();

  return [
    `Absent List - ${formatDate(currentDate)}`,
    `Total Absent: ${absent.length}`,
    "",
    createNumberedList(absent)
  ].join("\n");
}

/* ==========================================
   COPY AND SHARE
========================================== */

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement("textarea");

      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";

      document.body.appendChild(textarea);
      textarea.select();

      const successful = document.execCommand("copy");
      textarea.remove();

      if (!successful) {
        throw new Error("Copy command failed.");
      }
    }

    alert("Copied successfully!");
  } catch (error) {
    console.error("Copy failed:", error);
    alert("Unable to copy. Please check browser permissions.");
  }
}

async function shareReport() {
  const report = getFullReport();

  if (navigator.share) {
    try {
      await navigator.share({
        title: "Class Attendance Report",
        text: report
      });
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Share failed:", error);
        await copyText(report);
      }
    }
  } else {
    await copyText(report);
  }
}

/* ==========================================
   CSV EXPORT
========================================== */

function exportCSV() {
  const rows = [
    ["Registration Number", "Student Name", "Date", "Status"]
  ];

  STUDENTS.forEach(student => {
    rows.push([
      student.roll,
      student.name,
      currentDate,
      getStatus(student).toUpperCase()
    ]);
  });

  const csv = "\uFEFF" + rows.map(row =>
    row.map(value =>
      `"${String(value).replace(/"/g, '""')}"`
    ).join(",")
  ).join("\r\n");

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `attendance-${currentDate}.csv`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

/* ==========================================
   FINISH ATTENDANCE
========================================== */

function finishAttendance() {
  const counts = getCounts();

  if (counts.pending === 0) {
    alert("Attendance is already complete!");
    return;
  }

  const confirmed = confirm(
    `${counts.pending} students are still unmarked.\n\n` +
    "Do you want to mark all remaining students as ABSENT?"
  );

  if (!confirmed) return;

  STUDENTS.forEach(student => {
    if (getStatus(student) === "pending") {
      attendance[student.roll] = "absent";
    }
  });

  saveAttendance();
  renderAll();

  alert("Attendance completed successfully!");
}

/* ==========================================
   RESET DATE
========================================== */

function resetDay() {
  const confirmed = confirm(
    `Are you sure you want to reset attendance for ${formatDate(currentDate)}?`
  );

  if (!confirmed) return;

  attendance = {};
  currentIndex = 0;

  saveAttendance();
  renderAll();

  getElement("rollInput").value = "";
  renderManual();

  alert("Attendance for this date has been reset.");
}

/* ==========================================
   MODE SWITCHING
========================================== */

function switchMode(mode) {
  currentMode = mode;

  getElement("sequentialPanel").hidden =
    mode !== "sequential";

  getElement("manualPanel").hidden =
    mode !== "manual";

  getElement("listPanel").hidden =
    mode !== "list";

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.mode === mode
    );
  });

  if (mode === "manual") {
    renderManual();
  }

  if (mode === "list") {
    renderStudentList();
  }
}

/* ==========================================
   RENDER ALL
========================================== */

function renderAll() {
  updateDateDisplay();
  renderStats();
  renderSequential();
  renderStudentList();
}

/* ==========================================
   EVENT LISTENERS
========================================== */

function attachEvents() {
  getElement("attendanceDate").addEventListener(
    "change",
    event => changeDate(event.target.value)
  );

  getElement("seqPresent").addEventListener(
    "click",
    () => setStatus(STUDENTS[currentIndex].roll, "present", true)
  );

  getElement("seqAbsent").addEventListener(
    "click",
    () => setStatus(STUDENTS[currentIndex].roll, "absent", true)
  );

  getElement("seqBack").addEventListener(
    "click",
    goPrevious
  );

  getElement("seqNext").addEventListener(
    "click",
    skipStudent
  );

  getElement("rollInput").addEventListener(
    "input",
    renderManual
  );

  getElement("manualPresent").addEventListener(
    "click",
    () => markManual("present")
  );

  getElement("manualAbsent").addEventListener(
    "click",
    () => markManual("absent")
  );

  getElement("studentSearch").addEventListener(
    "input",
    renderStudentList
  );

  document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
      switchMode(button.dataset.mode);
    });
  });

  getElement("shareBtn").addEventListener(
    "click",
    shareReport
  );

  getElement("copyPresentBtn").addEventListener(
    "click",
    () => copyText(getPresentReport())
  );

  getElement("copyAbsentBtn").addEventListener(
    "click",
    () => copyText(getAbsentReport())
  );

  getElement("copyBothBtn").addEventListener(
    "click",
    () => copyText(getFullReport())
  );

  getElement("csvBtn").addEventListener(
    "click",
    exportCSV
  );

  getElement("finishBtn").addEventListener(
    "click",
    finishAttendance
  );

  getElement("resetBtn").addEventListener(
    "click",
    resetDay
  );
}

/* ==========================================
   INITIALIZE APPLICATION
========================================== */

function initializeApp() {
  getElement("totalCount").textContent = STUDENTS.length;

  loadAttendance();

  currentIndex = findNextUnmarked(-1);
  if (currentIndex === -1) currentIndex = 0;

  attachEvents();
  renderAll();
  switchMode("sequential");

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js")
        .catch(error => {
          console.error("Service worker registration failed:", error);
        });
    });
  }
}

document.addEventListener("DOMContentLoaded", initializeApp);
