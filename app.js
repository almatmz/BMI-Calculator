const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const fs = require("fs");

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

const getHtmlPage = () => {
  const filePath = path.join(__dirname, "index.html");
  return fs.readFileSync(filePath, "utf8");
};

app.get("/style.css", (req, res) => {
  res.sendFile(path.join(__dirname, "style.css"));
});

app.get("/", (req, res) => {
  let html = getHtmlPage();
  html = html.replace("", "");
  res.send(html);
});

app.post("/calculate-bmi", (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  let html = getHtmlPage();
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
    } else if (bmi >= 18.5 && bmi < 24.9) {
      category = "Normal weight";
      colorClass = "text-green";
    } else if (bmi >= 25 && bmi < 29.9) {
      category = "Overweight";
      colorClass = "text-yellow";
    } else {
      category = "Obese";
      colorClass = "text-red";
    }

    resultHtml = `
            <div class="result-box">
                <h2>Your BMI is: ${bmi}</h2>
                <p>Category: <span class="${colorClass}">${category}</span></p>
                <a href="/" class="reset-btn">Calculate Again</a>
            </div>
        `;
  }

  html = html.replace("", resultHtml);

  res.send(html);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
