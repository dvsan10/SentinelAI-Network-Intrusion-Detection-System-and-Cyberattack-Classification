
let trafficChart = null;

async function analyzeFile() {
    const fileInput = document.getElementById("csvFile");
    const button = document.getElementById("analyzeBtn");
    const message = document.getElementById("message");

    if (!fileInput.files.length) {
        message.textContent = "Please select a CSV file first.";
        return;
    }

    const file = fileInput.files[0];

    if (!file.name.toLowerCase().endsWith(".csv")) {
        message.textContent = "Please select a valid CSV file.";
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    button.disabled = true;
    button.textContent = "Analyzing...";
    message.textContent = "Processing network traffic. Please wait...";

    try {
        const response = await fetch("/predict", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Prediction failed.");
        }

        displayResults(data);
        message.textContent = "Analysis completed successfully.";

    } catch (error) {
        message.textContent = "Error: " + error.message;
    } finally {
        button.disabled = false;
        button.textContent = "Analyze Traffic";
    }
}

function displayResults(data) {
    const predictions = data.predictions;

    const total = data.total_records;
    const normal = data.normal_traffic;
    const malicious = data.malicious_traffic;

    // Update dashboard statistics
    document.getElementById("totalRecords").textContent = total.toLocaleString();
    document.getElementById("normalTraffic").textContent = normal.toLocaleString();
    document.getElementById("maliciousTraffic").textContent = malicious.toLocaleString();

    // Calculate percentages
    const normalPercentage = total > 0 ? (normal / total * 100) : 0;
    const maliciousPercentage = total > 0 ? (malicious / total * 100) : 0;

    document.getElementById("normalPercent").textContent =
        normalPercentage.toFixed(1) + "%";

    document.getElementById("maliciousPercent").textContent =
        maliciousPercentage.toFixed(1) + "%";

    // Count individual prediction classes
    const classCounts = {};

    predictions.forEach(item => {
        const prediction = item.prediction;
        classCounts[prediction] = (classCounts[prediction] || 0) + 1;
    });

    document.getElementById("uniqueClasses").textContent =
        Object.keys(classCounts).length;

    // Update chart
    updateChart(classCounts);

    // Update prediction table
    const resultsBody = document.getElementById("resultsBody");
    resultsBody.innerHTML = "";

    predictions.forEach((item, index) => {
        const isNormal = item.prediction.toLowerCase() === "normal";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td><span class="class-tag">${escapeHTML(item.prediction)}</span></td>
            <td>${(item.confidence * 100).toFixed(2)}%</td>
            <td class="${isNormal ? "status-normal" : "status-malicious"}">
                ${isNormal ? "Normal" : "Threat Detected"}
            </td>
        `;

        resultsBody.appendChild(row);
    });

    document.getElementById("resultCount").textContent =
        predictions.length + " records";

    document.getElementById("chartMessage").style.display = "none";
}

function updateChart(classCounts) {
    const ctx = document.getElementById("trafficChart");

    if (trafficChart) {
        trafficChart.destroy();
    }

    const labels = Object.keys(classCounts);
    const values = Object.values(classCounts);

    trafficChart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: [
                    "#22c55e",
                    "#ef4444",
                    "#3b82f6",
                    "#f59e0b",
                    "#a855f7",
                    "#06b6d4",
                    "#ec4899",
                    "#84cc16",
                    "#f97316",
                    "#64748b"
                ],
                borderColor: "#121d30",
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        color: "#cbd5e1",
                        padding: 15
                    }
                }
            }
        }
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}
