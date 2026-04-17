// FAQ toggle
document.querySelectorAll(".faq-question").forEach(q => {
  q.addEventListener("click", () => {
    const ans = q.nextElementSibling;
    ans.style.display = ans.style.display === "block" ? "none" : "block";
  });
});

function toggleMenu() {
  const menu = document.getElementById("servicesMenu");
  menu.style.display = menu.style.display === "block" ? "none" : "block";
}

// Modal logic for jobs
function openJob(id) {
  const modal = document.getElementById("jobModal");
  const content = document.getElementById("jobDetails");

  modal.style.display = "block";
  content.innerHTML = "Job details for Job ID: " + id;
}

document.querySelectorAll(".close").forEach(btn => {
  btn.onclick = () => {
    document.getElementById("jobModal").style.display = "none";
  };
});