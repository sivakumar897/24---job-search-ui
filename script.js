const jobs = [
    {
        id: 1,
        title: "Software Engineer",
        company: "TCS",
        location: "Bangalore",
        experience: "0-2 Years",
        skills: ["Java", "SQL", "Spring"],
        description: "Develop and maintain enterprise Java applications."
    },
    {
        id: 2,
        title: "Frontend Developer",
        company: "Infosys",
        location: "Hyderabad",
        experience: "1-3 Years",
        skills: ["HTML", "CSS", "JavaScript", "React"],
        description: "Build responsive UI using modern frontend technologies."
    },
    {
        id: 3,
        title: "Backend Developer",
        company: "Wipro",
        location: "Chennai",
        experience: "2-4 Years",
        skills: ["Node.js", "MongoDB", "APIs"],
        description: "Develop scalable backend services."
    },
    {
        id: 4,
        title: "Data Analyst",
        company: "Accenture",
        location: "Pune",
        experience: "0-2 Years",
        skills: ["Python", "Excel", "Power BI"],
        description: "Analyze business data and generate reports."
    },
    {
        id: 5,
        title: "Cyber Security Analyst",
        company: "Cognizant",
        location: "Bangalore",
        experience: "1-3 Years",
        skills: ["Linux", "Networking", "SIEM"],
        description: "Monitor and secure enterprise systems."
    },
    {
        id: 6,
        title: "Java Developer",
        company: "HCL",
        location: "Noida",
        experience: "2-5 Years",
        skills: ["Java", "Microservices"],
        description: "Develop Java-based microservices."
    },
    {
        id: 7,
        title: "DevOps Engineer",
        company: "Tech Mahindra",
        location: "Hyderabad",
        experience: "2-4 Years",
        skills: ["Docker", "AWS", "CI/CD"],
        description: "Automate deployments and manage cloud infrastructure."
    },
    {
        id: 8,
        title: "Full Stack Developer",
        company: "Zoho",
        location: "Chennai",
        experience: "1-3 Years",
        skills: ["JavaScript", "Node.js", "React"],
        description: "Work on frontend and backend development."
    },
    {
        id: 9,
        title: "UI/UX Designer",
        company: "Flipkart",
        location: "Bangalore",
        experience: "1-4 Years",
        skills: ["Figma", "Adobe XD"],
        description: "Design user-friendly interfaces."
    },
    {
        id: 10,
        title: "Cloud Engineer",
        company: "Amazon",
        location: "Hyderabad",
        experience: "2-5 Years",
        skills: ["AWS", "Linux", "Networking"],
        description: "Manage cloud-based infrastructure."
    }
];

const jobList = document.getElementById("jobList");
displayJobs(jobs);

function displayJobs(list) {
    jobList.innerHTML = "";
    list.forEach(job => {
        jobList.innerHTML += `
        <div class="job-card">
            <h3>${job.title}</h3>
            <p><b>${job.company}</b> • ${job.location}</p>
            <p>Experience: ${job.experience}</p>
            <p>Skills: ${job.skills.join(", ")}</p>
            <button onclick="openJob(${job.id})" class="apply-btn">Apply</button>
        </div>`;
    });
}

function searchJobs() {
    const value = document.getElementById("search").value.toLowerCase();
    const filtered = jobs.filter(job =>
        job.title.toLowerCase().includes(value) ||
        job.company.toLowerCase().includes(value) ||
        job.location.toLowerCase().includes(value) ||
        job.skills.join(" ").toLowerCase().includes(value)
    );
    displayJobs(filtered);
}

function openJob(id) {
    const job = jobs.find(j => j.id === id);
    localStorage.setItem("selectedJob", JSON.stringify(job));
    window.location.href = "job.html";
}
