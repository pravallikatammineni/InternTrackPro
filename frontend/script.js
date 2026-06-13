const applications = [];

function renderApplications() {
    const list = document.getElementById("applicationList");

    if (applications.length === 0) {
        list.innerHTML = "No applications added yet.";
        return;
    }

    let html = "";

    applications.forEach((app, index) => {
        html += `
            <div class="application-card">
                <h3>${app.company}</h3>
                <p>Role: ${app.role}</p>
                <p>Status: ${app.status}</p>
                <button type="button" onclick="deleteApplication(${index})">Delete</button>
                <hr>
            </div>
        `;
    });

    list.innerHTML = html;
}

function deleteApplication(index) {
    applications.splice(index, 1);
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

    renderApplications();

    document.getElementById("company").value = "";
    document.getElementById("role").value = "";
});