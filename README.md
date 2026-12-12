
<div align="center">

# 🚀 PipelineLab

### Build. Deploy. Learn.

An interactive CI/CD playground that transforms website creation
into a real-world DevOps experience.

![Version](https://img.shields.io/badge/Version-2.0-blue?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)

[![Live Demo](https://img.shields.io/badge/Launch-PipelineLab-2563EB?style=for-the-badge&logo=rocket)](https://pipelinelab.duckdns.org)

</div>

---

## 💡 About

PipelineLab is a full-stack, cloud-hosted platform that allows users
to build, customize and deploy their own websites through a real
automated CI/CD pipeline.

Create a website, click **Save & Deploy**, watch the pipeline execute,
and receive your own public website URL.

## ✨ Features

- 🎨 Drag-and-drop visual website builder
- 💻 HTML & CSS code editor
- 👤 Personal accounts and website workspaces
- 🔄 Automated GitHub commits and Jenkins builds
- 📊 Live pipeline monitoring and deployment history
- ☁️ Automated Oracle Cloud publishing
- 🔗 Personal HTTPS website URLs
- 🚀 View Live Website and Copy URL

## 🛠️ Tech Stack

<div align="center">

![React](https://skillicons.dev/icons?i=react,vite,materialui,nodejs,express,postgres)

![DevOps](https://skillicons.dev/icons?i=git,github,jenkins,docker,nginx,linux)

![SonarQube](https://img.shields.io/badge/SonarQube-Code_Quality-4E9BCD?style=for-the-badge&logo=sonarqube)
![Oracle](https://img.shields.io/badge/Oracle-Cloud-F80000?style=for-the-badge&logo=oracle)
![GrapesJS](https://img.shields.io/badge/GrapesJS-Visual_Editor-9333EA?style=for-the-badge)
![Monaco](https://img.shields.io/badge/Monaco-Code_Editor-007ACC?style=for-the-badge)

</div>

## ⚙️ How It Works

```mermaid
graph TD
    A[🎨 Create Website] --> B[💾 Save & Deploy]
    B --> C[GitHub Commit]
    C --> D[Jenkins Pipeline]
    D --> E[Validate & Package]
    E --> F[Oracle Cloud]
    F --> G[🌐 Live Website]
```

## 🔄 Application CI/CD Pipeline

```mermaid
graph TD
    A[GitHub Push] --> B[Jenkins]
    B --> C[Build & Test]
    C --> D[SonarQube]
    D --> E[Docker Build]
    E --> F[Docker Hub]
    F --> G[Oracle Cloud]
    G --> H[Health Check]
```

## 📸 Screenshots

### Website Editor

![Website Editor](docs/screenshots/visual-editor.png)

### Live CI/CD Pipeline

![Pipeline](docs/screenshots/pipeline.png)

### Cloud Publishing

![Cloud Publishing](docs/screenshots/cloud-publishing.png)

### Deployment History

![Deployment History](docs/screenshots/deployments.png)

## 🌐 Live Demo

| Service | Link |
|---|---|
| PipelineLab | [Launch Application](https://pipelinelab.duckdns.org) |
| Example Website | [View Published Website](https://pipelinelab-sites.duckdns.org/user-3/) |

> New deployments require the Jenkins instance and deployment
> worker to be online. Published websites remain accessible
> independently.

## 🧪 Project Status

- 10 passing automated authentication tests
- SonarQube demonstration quality gate
- Multi-user workspace testing
- Successful cloud publishing

Built as an educational DevOps project. Expanded automated
testing and deployment rollback are future improvements.

## 👨‍💻 Developer

**Ashen Kavisha**

Data Science Undergraduate | Full-Stack Developer

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github)](https://github.com/AshenKavisha)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin)](https://linkedin.com/in/ashen-kavisha-lakshan)

---

<div align="center">

⭐ Star this repository if you find it interesting!

**PipelineLab — Build. Deploy. Learn.**

</div>
