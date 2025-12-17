const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

const getHtmlPage = () => {
  return fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
};

app.get("/", (req, res) => {
  const html = getHtmlPage().replace("{{result}}", "");
  res.send(html);
});

app.post("/calculate-bmi", (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  let resultHtml = "";

  if (!weight || !height || weight <= 0 || height <= 0) {
    resultHtml = `<div class="alert error">Please enter valid positive numbers.</div>`;
  } else {
    const bmi = (weight / (height * height)).toFixed(2);

    let category = "";
    let colorClass = "";

    if (bmi < 18.5) {
      category = "Underweight";
      colorClass = "text-blue";
    } else if (bmi < 24.9) {
      category = "Normal weight";
      colorClass = "text-green";
    } else if (bmi < 29.9) {
      category = "Overweight";
      colorClass = "text-yellow";
    } else {
      category = "Obese";
      colorClass = "text-red";
    }

    resultHtml = `
      <div class="result-box">
        <h2>Your BMI: ${bmi}</h2>
        <p>Category: <span class="${colorClass}">${category}</span></p>
        <a href="/" class="reset-btn">Calculate Again</a>
      </div>
    `;
  }

  const html = getHtmlPage().replace("{{result}}", resultHtml);
  res.send(html);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
