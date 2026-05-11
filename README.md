# Dockerized Playwright QA Tests 

This project demonstrates a real-world **QA Automation framework** using Playwright, containerized with Docker and orchestrated using Docker Compose. The goal of this project is to simulate how QA teams run automated UI tests in consistent, isolated environments across development and CI systems.

---

## 📌 Project Overview

This framework automates UI testing for the AiAxio web application:

👉 https://aiaxio.com/

It focuses on validating the **Sign In functionality** using Playwright inside a Dockerized environment.

---

## 🧪 Test Scenario

The automated test performs the following steps:

- Navigate to AiAxio homepage
- Validate page title
- Click on **Sign In**
- Fill in email and password
- Submit login form
- Validate successful execution

---

## 🛠 Tech Stack

- Playwright (UI Automation)
- TypeScript
- Node.js
- Docker
- Docker Compose
- GitHub Actions (CI-ready structure)

---

## 🐳 Run Tests Locally (Without Docker)

### Install dependencies
```bash
npm install
````

### Run tests

```bash
npx playwright test
```

---

## 🐳 Run Tests Using Docker

### Build image

```bash
docker build -t aiaxio-playwright-tests .
```

### Run container

```bash
docker run --rm aiaxio-playwright-tests
```

---

## 🐙 Run Tests Using Docker Compose (Recommended)

### Start execution

```bash
docker compose up
```

### Stop execution

```bash
docker compose down
```

---

## ⚙️ What Docker Compose Does

When you run `docker compose up`, it:

* Builds the Docker image if needed
* Starts a container
* Executes Playwright tests inside the container
* Ensures consistent execution across environments
* Simplifies test execution into a single command

---

## 📊 Test Reports

Playwright generates HTML reports after execution.

To view report locally:


npx playwright show-report

---
## 💡 Key Learning Outcomes

This project demonstrates:
- Dockerizing Playwright automation tests
- Running UI tests in isolated environments
- Using Docker Compose for orchestration
- Ensuring environment consistency for QA testing
- Real-world automation workflow simulation
---

## 🚀 Future Improvements

- Add GitHub Actions CI/CD pipeline
- Parallel test execution in Docker
- Test artifacts upload (reports, screenshots)

## 🚀 CI/CD Pipeline (GitHub Actions)

This project includes a **GitHub Actions CI pipeline** that:

- Builds the Docker image
- Runs Playwright tests inside a container
- Executes tests automatically on every push or pull request

👉 Location: `.github/workflows/playwright-ci.yml`


