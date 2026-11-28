
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Student Grade Calculator Backend is Running!");
});

app.post("/api/calculate", (req, res) => {
    const { name, registerNumber, marks } = req.body;

    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof registerNumber !== "string" ||
        !registerNumber.trim() ||
        !Array.isArray(marks) ||
        marks.length !== 5 ||
        marks.some(mark =>
            typeof mark !== "number" ||
            !Number.isInteger(mark) ||
            mark < 0 ||
            mark > 100
        )
    ) {
        return res.status(400).json({
            message: "Please enter valid student details and five marks."
        });
    }

    const total = marks.reduce((sum, mark) => sum + mark, 0);
    const average = total / 5;
    const percentage = (total / 500) * 100;

    const status = marks.every(mark => mark >= 35)
        ? "PASS"
        : "FAIL";

    let grade;

    if (status === "FAIL") {
        grade = "RA";
    } else if (average >= 90) {
        grade = "O";
    } else if (average >= 80) {
        grade = "A+";
    } else if (average >= 70) {
        grade = "A";
    } else if (average >= 60) {
        grade = "B+";
    } else if (average >= 50) {
        grade = "B";
    } else {
        grade = "C";
    }

    res.json({
        name: name.trim(),
        registerNumber: registerNumber.trim(),
        marks,
        total,
        average,
        percentage,
        grade,
        status
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
