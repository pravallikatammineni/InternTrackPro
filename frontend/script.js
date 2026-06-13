let applications = JSON.parse(localStorage.getItem("applications")) || [];

function renderApplications() {
    const list = document.getElementById("applicationList");
    const searchText = document.getElementById("searchBox")?.value.toLowerCase() || "";

    if (applications.length === 0) {
        list.innerHTML = "No applications added yet.";
        return;
    }

    let html = "";

    applications.forEach((app, index) => {
        if (
            !app.company.toLowerCase().includes(searchText) &&
            !app.role.toLowerCase().includes(searchText)
        ) {
            return;
        }

        html += `
            <div class="card">
                <h3>${app.company}</h3>
                <p>Role: ${app.role}</p>
                <label>Status:
                    <select onchange="updateStatus(${index}, this.value)">
                        <option value="Applied" ${app.status === "Applied" ? "selected" : ""}>Applied</option>
                        <option value="OA Scheduled" ${app.status === "OA Scheduled" ? "selected" : ""}>OA Scheduled</option>
                        <option value="Interview Scheduled" ${app.status === "Interview Scheduled" ? "selected" : ""}>Interview Scheduled</option>
                        <option value="Rejected" ${app.status === "Rejected" ? "selected" : ""}>Rejected</option>
                        <option value="Selected" ${app.status === "Selected" ? "selected" : ""}>Selected</option>
                    </select>
                </label>
                <button type="button" onclick="deleteApplication(${index})">Delete</button>
                <hr>
            </div>
        `;
    });

    if (html === "") {
        list.innerHTML = "No matching applications found.";
        return;
    }

    list.innerHTML = html;
}

function renderStats() {
    const total = applications.length;
    const selected = applications.filter(app => app.status === "Selected").length;
    const rejected = applications.filter(app => app.status === "Rejected").length;

    document.getElementById("stats").innerHTML = `
        Total Applications: ${total}<br>
        Selected: ${selected}<br>
        Rejected: ${rejected}
    `;
}

function deleteApplication(index) {
    applications.splice(index, 1);

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

    renderApplications();
    renderStats();
}

function updateStatus(index, newStatus) {
    applications[index].status = newStatus;

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

    renderApplications();
    renderStats();
}

document.querySelector("button").addEventListener("click", () => {

    const company = document.getElementById("company").value;
    const role = document.getElementById("role").value;
    const status = document.getElementById("status").value;

    applications.push({
        company,
        role,
        status
    });

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

    renderApplications();
    renderStats();

    document.getElementById("company").value = "";
    document.getElementById("role").value = "";
});

renderApplications();
renderStats();
document
    .getElementById("searchBox")
    ?.addEventListener("input", renderApplications);