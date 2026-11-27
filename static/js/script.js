const imageInput = document.querySelector('input[name="image"]');

if (imageInput) {

    imageInput.addEventListener("change", function () {

        const file = this.files[0];

        if (file) {
            document.getElementById("preview").src = URL.createObjectURL(file);
            document.getElementById("preview").style.display = "block";
        }

    });

}

// ================= Admin Chart =================

document.addEventListener("DOMContentLoaded", function () {

    const canvas = document.getElementById("complaintChart");

    if (!canvas) return;

    const pending = Number(canvas.dataset.pending);
    const inProgress = Number(canvas.dataset.progress);
    const resolved = Number(canvas.dataset.resolved);

    new Chart(canvas, {
        type: "doughnut",
        data: {
            labels: ["Pending", "In Progress", "Resolved"],
            datasets: [{
                data: [pending, inProgress, resolved],
                backgroundColor: [
                    "#FFC107",
                    "#0DCAF0",
                    "#198754"
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });

});