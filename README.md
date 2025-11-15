# Playwright FashionHub – Full Automation Suite

This repository contains a complete Playwright + TypeScript automation framework for the **FashionHub** demo application.

Folder: **playwright-fashionhub**

---

## 🚀 Features

- **Playwright + TypeScript** end-to-end test suite  
- **Multi-browser support:** Chromium, Firefox, WebKit  
- **Multi-environment support:** `local`, `staging`, `prod`  
- **Docker-ready** test execution  
- **CI-ready** (Jenkinsfile + GitHub Actions workflow included)  
- **Allure + Playwright HTML reporting**  
- **CSV export** of GitHub Pull Requests (Test Case 4)  
- Clean, scalable project structure  
- Fully automated build & execution

---

## 📁 Project Structure

```
playwright-fashionhub/
│
├── tests/                          # All test cases
│   ├── tc01-no-console-errors.spec.ts
│   ├── tc02-status-codes.spec.ts
│   ├── tc03-login.spec.ts
│   └── tc04-github-prs.spec.ts
│
├── src/
│   ├── env.ts                      # Environment switching logic
│   └── utils/
│       └── csv.ts                  # CSV helper
│
├── playwright.config.ts            # Playwright configuration
├── Dockerfile                      # Docker runner
├── Jenkinsfile                     # Jenkins CI pipeline
├── .github/workflows/ci.yml        # GitHub Actions CI workflow
├── package.json
├── tsconfig.json
└── README.md
```

---

## ⚙️ Installation

```bash
npm install
npx playwright install --with-deps
```

Installs all Playwright browsers and required OS dependencies.

---

## ▶️ Running Tests

### **1. Run using default environment (prod)**

```bash
npm test
```

---

## **2. Run on a specific environment**

Project supports **3 ways** to specify an environment:

### **A) Using environment variable — Mac/Linux**

```bash
ENV=local npm test
ENV=staging npm test
```

### **B) Using environment variable — Windows CMD**

```cmd
set ENV=local
npm test
```

### **C) Using PowerShell**

```powershell
$env:ENV="local"
npm test
```

---

## **3. Run in a specific browser in headless mode**

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

---

## **4. Run in a specific browser in headed mode**

```bash
npx playwright test --project=chromium --headed
npx playwright test --project=firefox --headed
npx playwright test --project=webkit --headed
```

---

## **5. Run all browsers**

```bash
npx playwright test
```

---

## 🐳 Running in Docker

### Build image:

```bash
docker build -t playwright-fashionhub .
```

### Run tests inside container:

Run with default environment - prod, we have set prod as default environment if not provided in env.ts file.

```bash
docker run --rm playwright-fashionhub
```

Run with another environment:

```bash
docker run --rm -e ENV=local playwright-fashionhub
```

---

## 📊 Test Reports

### **Playwright HTML report**

```bash
npx playwright show-report
```

---

### **Allure report**

Generate:

```bash
npm run allure:generate
```

Open:

```bash
npm run allure:open
```

---

## 📄 Outputs Generated

- `playwright-report/` – Playwright HTML report  
- `allure-results/` → `allure-report/` – Allure report output  
- `pull_requests.csv` – Exported GitHub PR list (Test Case 4)

---

## 🤖 CI Integration

### **GitHub Actions**

Runs automatically on every push using:

```
.github/workflows/ci.yml
```

### **Jenkins**

Runs inside Docker using:

```
Jenkinsfile
```

---

## 🌍 Supported Environments (env.ts)

Priority order:

1. ENV variable →
🌍 Supported Environments (env.ts)
Environment is selected using environment variables only: 

For MAC/Linux:
ENV=local npm test
ENV=staging npm test

For Windows/CMD:
set ENV=local
npm test

For Windows Powershell:
$env:ENV="local"
npm test

2. Default → `prod`
If no environment is provided, default environment selected is prod.

### Environment URLs

| Environment | URL |
|------------|-----|
| **prod**   | https://pocketaces2.github.io/fashionhub/ |
| **staging** | https://staging-env/fashionhub/ |
| **local**   | http://localhost:4000/fashionhub/ |

---

## ✔️ Test Cases Implemented

### **TC01 – No Console Errors**
About page loads with one JavaScript console error.
Verified if the clothing page loads with zero Javascript console error.

---

### **TC02 – Verify Status Codes**
Crawls all `<a>` links and ensures:
- Status **200–399** (2xx or 3xx)
- No **4xx** or **5xx** errors

---

### **TC03 – Login**
Validates login flow using demo credentials defined in the UI.

---

### **TC04 – GitHub PR Export**
Scrapes GitHub Pull Requests and writes a CSV containing:
- PR name  
- Created date  
- Author  

---

## 🛠 In case of any issues being faced wrt environment or browser.

### **1. Environment not changing**
Might be using the wrong shell.

Verify if you are using the below ways to set based on OS:  
- **Mac/Linux:** `ENV=local npm test`  
- **Windows CMD:** `set ENV=local && npm test`  
- **Windows PowerShell:** `$env:ENV="local"` 

---

### **2. GitHub PR scraping fails**
GitHub may block requests or load slowly.

We can try to run the test in headed mode.

```bash
npx playwright test tc04-github-prs.spec.ts --headed
```

Or increase timeout inside the test.

---

### **3. Browser not launching**
Ensure dependencies installed:

```bash
npx playwright install --with-deps
```

---


