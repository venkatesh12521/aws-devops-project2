const express = require("express");
const path = require("path");
const mysql = require("mysql2");

const app = express();

const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

const db = mysql.createConnection({

    host: process.env.DB_HOST,

    user: process.env.DB_USER,

    password: process.env.DB_PASSWORD,

    database: process.env.DB_NAME

});

db.connect((err)=>{

    if(err){

        console.log("Database connection failed");

        console.log(err.message);

        process.exit(1);

    }

    console.log("Connected to MySQL successfully!");

});

app.get("/health",(req,res)=>{

    res.json({

        status:"UP",

        service:"DevOps Infrastructure Dashboard",

        version:"1.0",

        database:"Connected"

    });

});

app.get("/",(req,res)=>{

db.query("SELECT * FROM employees",(err,employees)=>{

if(err){

return res.status(500).send(err.message);

}

let rows="";

employees.forEach(emp=>{

rows+=`

<tr>

<td>${emp.id}</td>

<td>${emp.name}</td>

<td>${emp.role}</td>

<td>

<span class="status active">

Active

</span>

</td>

</tr>

`;

});

res.send(`

<!DOCTYPE html>

<html lang="en">

<head>

<meta charset="UTF-8">

<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>DevOps Infrastructure Dashboard</title>

<link rel="stylesheet" href="/css/style.css">

<link rel="stylesheet"

href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">

</head>

<body>

<header>

<div class="header-left">

<h1>

<i class="fa-solid fa-rocket"></i>

DevOps Infrastructure Dashboard

</h1>

<p>

Docker Compose • Node.js • MySQL • Nginx

</p>

</div>

<div class="header-right">

<div class="badge">

Development

</div>

<div class="badge success">

Healthy

</div>

</div>

</header>

<main class="container">

<section class="status-grid">

<div class="card">

<i class="fa-brands fa-docker icon docker"></i>

<h3>Docker</h3>

<p>Running</p>

<span class="status active">

Healthy

</span>

</div>

<div class="card">

<i class="fa-brands fa-node-js icon node"></i>

<h3>Node.js</h3>

<p>Express Server</p>

<span class="status active">

Online

</span>

</div>

<div class="card">

<i class="fa-solid fa-database icon mysql"></i>

<h3>MySQL</h3>

<p>Database Connected</p>

<span class="status active">

Connected

</span>

</div>

<div class="card">

<i class="fa-solid fa-server icon nginx"></i>

<h3>Nginx</h3>

<p>Reverse Proxy</p>

<span class="status active">

Running

</span>

</div>

</section>

<section>

<h2>

<i class="fa-solid fa-circle-info"></i>

Project Information

</h2>

<div class="info-grid">

<div class="info-card">

<h4>Environment</h4>

<p>Development</p>

</div>

<div class="info-card">

<h4>Containers</h4>

<p>3</p>

</div>

<div class="info-card">

<h4>Database</h4>

<p>${employees.length} Employees</p>

</div>

<div class="info-card">

<h4>Health</h4>

<p>Healthy</p>

</div>

</div>

</section>

<section>

<h2>

<i class="fa-solid fa-users"></i>

Employee Database

</h2>

<table>

<thead>

<tr>

<th>ID</th>

<th>Name</th>

<th>Role</th>

<th>Status</th>

</tr>

</thead>

<tbody>

${rows}

</tbody>

</table>

</section>

<section>

<h2>

<i class="fa-solid fa-layer-group"></i>

Technology Stack

</h2>

<div class="tech-grid">

<div class="tech-card">
🐳 Docker
</div>

<div class="tech-card">
📦 Docker Compose
</div>

<div class="tech-card">
🟢 Node.js
</div>

<div class="tech-card">
⚡ Express
</div>

<div class="tech-card">
🗄 MySQL
</div>

<div class="tech-card">
🌐 Nginx
</div>

</div>

</section>

<section>

<h2>

<i class="fa-solid fa-code-branch"></i>

CI/CD Pipeline

</h2>

<div class="pipeline">

<div class="step success">

GitHub

</div>

<div class="arrow">

➜

</div>

<div class="step success">

Docker Build

</div>

<div class="arrow">

➜

</div>

<div class="step success">

Docker Compose

</div>

<div class="arrow">

➜

</div>

<div class="step success">

Running

</div>

</div>

</section>

<section>

<h2>

<i class="fa-solid fa-diagram-project"></i>

Architecture

</h2>

<div class="architecture">

<div>

🌍 Browser

</div>

<span>↓</span>

<div>

🌐 Nginx

</div>

<span>↓</span>

<div>

🟢 Node.js

</div>

<span>↓</span>

<div>

🗄 MySQL

</div>

</div>

</section>

</main>

<footer>

<p>

Developed by Venkatesh • DevOps Portfolio Project

</p>

<p>

Docker • Docker Compose • Node.js • Express • MySQL • Nginx

</p>

</footer>

</body>

</html>

`);

});

});

app.listen(PORT, () => {

console.log(`Server running on port ${PORT}`);

});