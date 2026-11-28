
const form = document.getElementById("gradeForm");
const resultCard = document.getElementById("resultCard");
const resetBtn = document.getElementById("resetBtn");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const registerNumber = document.getElementById("registerNumber").value.trim();

    const marks = [...document.querySelectorAll(".mark")]
        .map(input => Number(input.value));

    if (!name || !registerNumber || marks.length !== 5) {
        alert("Please fill all the details.");
        return;
    }

    if (marks.some(mark => !Number.isInteger(mark) || mark < 0 || mark > 100)) {
        alert("Enter valid whole-number marks between 0 and 100.");
        return;
    }

    const button = document.querySelector(".calculate-btn");
    button.disabled = true;
    button.textContent = "Calculating...";

    try {
        const response = await fetch("http://localhost:5000/api/calculate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                registerNumber,
                marks
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Calculation failed.");
        }

        document.getElementById("resultName").textContent = data.name;
        document.getElementById("resultReg").textContent =
            "Register No: " + data.registerNumber;

        document.getElementById("grade").textContent = data.grade;
        document.getElementById("status").textContent = data.status;
        document.getElementById("status").classList.toggle(
            "fail", data.status === "FAIL"
        );

        document.getElementById("total").textContent =
            data.total + "/500";

        document.getElementById("average").textContent =
            data.average.toFixed(2);

        document.getElementById("percentage").textContent =
            data.percentage.toFixed(2) + "%";

        const progress = document.getElementById("progressFill");
        progress.style.width = "0%";

        resultCard.classList.remove("show");
        resetBtn.classList.remove("show");

        void resultCard.offsetWidth;

        resultCard.classList.add("show");
        resetBtn.classList.add("show");

        setTimeout(() => {
            progress.style.width = data.percentage + "%";
        }, 200);

        if (data.status === "PASS") {
            celebrate();
        }

        resultCard.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } catch (error) {
        alert(error.message);
    } finally {
        button.disabled = false;
        button.innerHTML = 'Calculate My Result <span>→</span>';
    }
});

function celebrate() {
    const symbols = ["🎉", "✨", "🎊", "⭐"];

    for (let i = 0; i < 35; i++) {
        const particle = document.createElement("span");

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.position = "fixed";
        particle.style.left = Math.random() * 100 + "vw";
        particle.style.top = "-30px";
        particle.style.fontSize = "20px";
        particle.style.zIndex = "9999";
        particle.style.pointerEvents = "none";
        particle.style.transition = "transform 2.5s linear, opacity 2.5s";

        document.body.appendChild(particle);

        requestAnimationFrame(() => {
            particle.style.transform =
                `translateY(${window.innerHeight + 50}px) rotate(500deg)`;
            particle.style.opacity = "0";
        });

        setTimeout(() => particle.remove(), 2600);
    }
}

resetBtn.addEventListener("click", function () {
    form.reset();

    resultCard.classList.remove("show");
    resetBtn.classList.remove("show");

    document.getElementById("progressFill").style.width = "0%";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
