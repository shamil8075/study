function calculateAttendance() {
  const total = Number(document.getElementById("totalClasses").value);
  const attended = Number(document.getElementById("attendedClasses").value);
  const result = document.getElementById("result");

  if (total <= 0 || attended < 0) {
    result.textContent = "Please enter valid numbers.";
    result.className = "danger";
    return;
  }

  if (attended > total) {
    result.textContent = "Attended classes cannot exceed total classes.";
    result.className = "danger";
    return;
  }

  const percentage = (attended / total) * 100;

  result.textContent = `Attendance: ${percentage.toFixed(2)}%`;

  if (percentage >= 75) {
    result.className = "good";
  } else if (percentage >= 60) {
    result.className = "warning";
  } else {
    result.className = "danger";
  }
}
