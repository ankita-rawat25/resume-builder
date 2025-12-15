const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const phoneInput = document.getElementById("phoneInput");
const skillsInput = document.getElementById("skillsInput");
const expInput = document.getElementById("expInput");

const namePreview = document.getElementById("namePreview");
const contactPreview = document.getElementById("contactPreview");
const skillsPreview = document.getElementById("skillsPreview");
const expPreview = document.getElementById("expPreview");

// Live update
nameInput.addEventListener("input", () => {
  namePreview.textContent = nameInput.value || "Your Name";
});

emailInput.addEventListener("input", updateContact);
phoneInput.addEventListener("input", updateContact);

function updateContact() {
  contactPreview.textContent = `${emailInput.value || "Email"} | ${phoneInput.value || "Phone"}`;
}

skillsInput.addEventListener("input", () => {
  skillsPreview.textContent = skillsInput.value || "Your skills here";
});

expInput.addEventListener("input", () => {
  expPreview.textContent = expInput.value || "Your experience here";
});
const downloadBtn = document.getElementById("downloadBtn");
const resume = document.querySelector(".preview-section");

downloadBtn.addEventListener("click", () => {
  html2pdf()
    .from(resume)
    .set({
      margin: 0.5,
      filename: 'My_Resume.pdf',
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    })
    .save();
});
const collegeInput = document.getElementById("collegeInput");
const degreeInput = document.getElementById("degreeInput");
const yearInput = document.getElementById("yearInput");

const collegePreview = document.getElementById("collegePreview");
const degreePreview = document.getElementById("degreePreview");
const yearPreview = document.getElementById("yearPreview");

collegeInput.addEventListener("input", () => {
  collegePreview.textContent = collegeInput.value || "College Name";
});

degreeInput.addEventListener("input", () => {
  degreePreview.textContent = degreeInput.value || "Degree";
});

yearInput.addEventListener("input", () => {
  yearPreview.textContent = yearInput.value || "Year";
});
const templateSelect = document.getElementById("templateSelect");
const resume = document.getElementById("resume");

templateSelect.addEventListener("change", () => {
  resume.className = `preview-section ${templateSelect.value}`;
});



