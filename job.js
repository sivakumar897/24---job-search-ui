const job = JSON.parse(localStorage.getItem("selectedJob"));

document.getElementById("title").innerText = job.title;
document.getElementById("company").innerText =
    job.company + " • " + job.location;
document.getElementById("experience").innerText =
    "Experience: " + job.experience;
document.getElementById("description").innerText = job.description;
document.getElementById("skills").innerText = job.skills.join(", ");

function applyNow() {
    document.getElementById("success").innerText =
        " Applied Successfully!";
}
