let applications = JSON.parse(localStorage.getItem("applications")) || [];

function renderApplications() {
    const list = document.getElementById("applicationList");

    if (applications.length === 0) {
        list.innerHTML = "No applications added yet.";
        return;
    }

    let html = "";

    applications.forEach((app, index) => {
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

    list.innerHTML = html;
}

function deleteApplication(index) {
    applications.splice(index, 1);

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

    renderApplications();
}

function updateStatus(index, newStatus) {
    applications[index].status = newStatus;

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

    renderApplications();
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

    document.getElementById("company").value = "";
    document.getElementById("role").value = "";
});

renderApplications();