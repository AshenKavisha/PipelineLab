
<div align="center">

# 🚀 PipelineLab

### Build. Deploy. Learn.

An interactive CI/CD playground that transforms website creation
into a real-world DevOps experience.

![Version](https://img.shields.io/badge/Version-2.0-blue?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)
![Pipeline](https://img.shields.io/badge/Pipeline-11_Stages-9333EA?style=for-the-badge)
![Hosting](https://img.shields.io/badge/Hosting-Oracle_Cloud-F80000?style=for-the-badge)

[![Live Demo](https://img.shields.io/badge/Launch-PipelineLab-2563EB?style=for-the-badge&logo=rocket)](https://pipelinelab.duckdns.org)

[Features](#-features) •
[Tech Stack](#-tech-stack) •
[Workflow](#-how-it-works) •
[Screenshots](#-screenshots) •
[Live Demo](#-live-demo)

</div>

---

## 💡 About

PipelineLab is a full-stack, cloud-hosted platform that allows users
to build, customize and deploy their own websites through a real
automated CI/CD pipeline.

Create a website, click **Save & Deploy**, explore each pipeline
stage, and receive your own public HTTPS website URL.

Unlike a simulated CI/CD playground, PipelineLab executes real
GitHub commits, Jenkins builds, SonarQube analysis and cloud deployments.

## ✨ Features

- 🎨 Drag-and-drop visual website builder
- 💻 HTML & CSS code editor
- 👤 Personal accounts and website workspaces
- 🔄 Automated GitHub commits and Jenkins builds
- 📊 Interactive 11-stage CI/CD workflow
- 🔍 Clickable stage cards with real execution details
- 🛡️ SonarQube code analysis and Quality Gates
- 📦 Automated website packaging and artifact archiving
- 📜 Deployment history and execution reports
- ☁️ Automated Oracle Cloud publishing
- 🌐 Cloud-hosted Jenkins and deployment worker
- 🔗 Personal HTTPS website URLs
- 🚀 View Live Website and Copy URL

## 🛠️ Tech Stack

<div align="center">

### Application Development

![Application](https://skillicons.dev/icons?i=react,vite,materialui,nodejs,express,postgres)

### DevOps & Infrastructure

![DevOps](https://skillicons.dev/icons?i=git,github,jenkins,docker,nginx,linux)

![SonarQube](https://img.shields.io/badge/SonarQube-Code_Quality-4E9BCD?style=for-the-badge&logo=sonarqube)
![Oracle](https://img.shields.io/badge/Oracle-Cloud-F80000?style=for-the-badge&logo=oracle)
![Caddy](https://img.shields.io/badge/Caddy-HTTPS-1F88C0?style=for-the-badge&logo=caddy)
![GrapesJS](https://img.shields.io/badge/GrapesJS-Visual_Editor-9333EA?style=for-the-badge)
![Monaco](https://img.shields.io/badge/Monaco-Code_Editor-007ACC?style=for-the-badge)

</div>

## ⚙️ How It Works

```mermaid
graph TD
    A["🎨 Create Website"] --> B["💾 Save & Deploy"]
    B --> C["GitHub Commit"]
    C --> D["Jenkins Orchestration"]
    D --> E["Checkout"]
    E --> F["Validate Website Files"]
    F --> G["SonarQube Analysis"]
    G --> H{"Quality Gate"}
    H -->|Passed| I["Generate Analysis Report"]
    H -->|Failed| X["Deployment Stopped"]
    I --> J["Package Website"]
    J --> K["Archive Artifacts"]
    K --> L["Publish to Oracle Cloud"]
    L --> M["Finalize Deployment"]
    M --> N["🌐 Live Website"]

    style A fill:#2563eb,color:#fff
    style H fill:#d97706,color:#fff
    style X fill:#dc2626,color:#fff
    style N fill:#16a34a,color:#fff
```

## 🔍 Interactive Pipeline Monitoring

Every pipeline stage can be explored through an interactive
details popup displaying actual execution data.

| Integration | Execution Details |
|---|---|
| GitHub | Commit SHA, repository, branch, changed files |
| Jenkins | Build number, status, execution duration |
| SonarQube | Bugs, vulnerabilities, code smells, ratings |
| Quality Gate | Status, conditions and thresholds |
| Analysis Report | Verified analysis ID and report metadata |
| Artifacts | Packaged and archived website files |
| Oracle Cloud | Publishing status and live website URL |

> All execution results are retrieved from real integrations
> and stored with their corresponding deployment.

## 🏗️ System Architecture

```mermaid
graph TD
    U["👤 User"] --> C["Caddy / HTTPS"]
    
    subgraph APP["Oracle Cloud — Application Server"]
        C --> F["React Frontend"]
        F --> B["Express Backend"]
        B --> DB[("PostgreSQL")]
        C --> N["Nginx Website Hosting"]
    end

    B --> G["GitHub Repository"]

    subgraph DEVOPS["Oracle Cloud — DevOps Server"]
        W["Deployment Worker"]
        J["Jenkins"]
        S["SonarQube"]
        W --> J
        J --> S
        J --> W
    end

    W <-->|Deployment API| B
    G -->|Source Checkout| J
    J -->|Secure Publishing| N
    N --> L["🌐 Published Websites"]

    style U fill:#2563eb,color:#fff
    style DB fill:#336791,color:#fff
    style L fill:#16a34a,color:#fff
```

## 🔄 Application CI/CD Pipeline

PipelineLab also uses a separate CI/CD pipeline to build,
test and deploy the platform itself.

```mermaid
graph TD
    A["GitHub Push"] --> B["Jenkins"]
    B --> C["Build & Test"]
    C --> D["SonarQube Analysis"]
    D --> E{"Quality Gate"}
    E -->|Passed| F["Docker Build"]
    E -->|Failed| X["Build Stopped"]
    F --> G["Docker Hub"]
    G --> H["Oracle Cloud Deployment"]
    H --> I["Health Check"]

    style X fill:#dc2626,color:#fff
    style I fill:#16a34a,color:#fff
```

## 📸 Screenshots

### 🎨 Website Editor

![Website Editor](docs/screenshots/visual-editor.png)

### 💻 HTML & CSS Code Editor

![Code Editor](docs/screenshots/code-editor.png)

### 🔄 Live CI/CD Pipeline

![Pipeline](docs/screenshots/pipeline.png)

### 🔍 Interactive Execution Details

![Execution Details](docs/screenshots/execution-details.png)

### 🛡️ SonarQube Analysis

![SonarQube Analysis](docs/screenshots/sonarqube-analysis.png)

### ✅ Quality Gate

![Quality Gate](docs/screenshots/quality-gate.png)

### ☁️ Cloud Publishing

![Cloud Publishing](docs/screenshots/cloud-publishing.png)

### 📜 Deployment History

![Deployment History](docs/screenshots/deployments.png)

## 🔐 Security

- JWT-based authentication
- User-specific website workspaces
- Server-side HTML and CSS validation
- Restricted website publishing permissions
- HTTPS communication
- Protected infrastructure credentials
- Deployment-specific execution reports
- Isolated published website directories

## 🌐 Live Demo

| Service | Link |
|---|---|
| PipelineLab | [Launch Application](https://pipelinelab.duckdns.org) |
| Example Website | [View Published Website](https://pipelinelab-sites.duckdns.org/user-3/) |

> The application, user deployment worker and Jenkins instance
> are hosted on Oracle Cloud. Users can deploy websites without
> requiring the developer's personal computer to be online.

## 🧪 Project Status

![Application](https://img.shields.io/badge/Application-Live-success)
![Tests](https://img.shields.io/badge/Authentication_Tests-10_Passing-success)
![Deployment](https://img.shields.io/badge/Deployment-Automated-blue)
![Reports](https://img.shields.io/badge/Execution_Reports-Verified-9333EA)

- 10 passing automated authentication tests
- SonarQube demonstration quality gate
- Multi-user workspace testing
- Successful 11-stage deployment workflow
- Verified GitHub, Jenkins and SonarQube execution details
- Successful automated cloud publishing

### 🔮 Future Improvements

- Expanded automated test coverage
- Deployment rollback functionality
- Per-user SonarQube project isolation
- Improved failed-deployment reporting

## 🧠 Learning Outcomes

- Designing and implementing real-world CI/CD pipelines
- Integrating GitHub, Jenkins and SonarQube APIs
- Containerizing full-stack applications using Docker
- Managing cloud infrastructure and secure deployments
- Implementing automated code quality checks
- Building interactive DevOps monitoring interfaces

## 👨‍💻 Developer

**Ashen Kavisha**

Data Science Undergraduate | Full-Stack Developer

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github)](https://github.com/AshenKavisha)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/ashen-kavisha)

---

<div align="center">

![GitHub Stars](https://img.shields.io/github/stars/AshenKavisha/PipelineLab?style=social)
![GitHub Forks](https://img.shields.io/github/forks/AshenKavisha/PipelineLab?style=social)

⭐ Star this repository if you find it interesting!

**PipelineLab — Build. Deploy. Learn.**

</div>
