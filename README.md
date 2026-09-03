# 🚀 Hritik Ranjan — DevOps Engineer Portfolio

> **Professional DevOps-focused portfolio website built with HTML, CSS and JavaScript, with automated CI/CD deployment to Amazon S3 using GitHub Actions.**

🌐 **Live Portfolio:** `devops.hritikranjan.in`
💻 **GitHub:** `https://github.com/hritikranjan1`
📝 **DevOps Blog:** `https://hritikdevopsjourney.hashnode.dev/`

---

## 📌 About the Project

This project is my personal **DevOps Engineer portfolio website**, designed to showcase my technical skills, hands-on DevOps projects, QA experience, cloud knowledge, technical writing and professional journey.

Instead of manually uploading website files to AWS, I implemented a simple CI/CD pipeline using **GitHub Actions and Amazon S3**.

Whenever changes are pushed to the `main` branch, GitHub Actions automatically:

1. Checks out the latest source code.
2. Configures AWS credentials securely using GitHub Secrets.
3. Connects to Amazon S3.
4. Synchronizes the website files with the S3 bucket.
5. Removes outdated files using `--delete`.
6. Publishes the latest version of the portfolio.

This makes the portfolio itself a practical demonstration of **Git, GitHub, CI/CD, AWS IAM, AWS CLI and S3 static website hosting**.

---

# 🎯 Project Objectives

The main objectives of this project are:

* Build a modern and professional DevOps-focused portfolio.
* Showcase AWS, Docker, Kubernetes, CI/CD and Linux skills.
* Demonstrate real-world Git workflow.
* Implement automated deployment using GitHub Actions.
* Host a static website using Amazon S3.
* Practice AWS IAM and least-privilege access.
* Store cloud credentials securely using GitHub Secrets.
* Eliminate manual website deployment.
* Demonstrate a complete CI/CD workflow from code commit to production deployment.

---

# 🏗️ Architecture

```text
                    👨‍💻 Developer
                         │
                         │ git push
                         ▼
                ┌──────────────────┐
                │      GitHub      │
                │    Repository    │
                └────────┬─────────┘
                         │
                         │ Push to main
                         ▼
                ┌──────────────────┐
                │ GitHub Actions   │
                │     CI/CD        │
                └────────┬─────────┘
                         │
                         │ AWS Credentials
                         │ from GitHub Secrets
                         ▼
                ┌──────────────────┐
                │     AWS IAM      │
                │  Access Control  │
                └────────┬─────────┘
                         │
                         │ AWS CLI
                         ▼
                ┌──────────────────┐
                │    Amazon S3     │
                │ Static Website   │
                │     Hosting      │
                └────────┬─────────┘
                         │
                         ▼
                  🌐 Live Website
```

---

# 🔄 CI/CD Workflow

The deployment workflow follows:

```text
Developer
   │
   │ Code changes
   ▼
Git
   │
   │ git push
   ▼
GitHub Repository
   │
   │ Trigger
   ▼
GitHub Actions
   │
   ├── Checkout source code
   │
   ├── Configure AWS credentials
   │
   └── AWS S3 Sync
   │
   ▼
Amazon S3
   │
   ▼
Live Portfolio
```

### Deployment Trigger

The workflow automatically runs whenever code is pushed to:

```text
main
```

Example:

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

This automatically triggers the deployment pipeline.

---

# 🛠️ Tech Stack

## Frontend

* HTML5
* CSS3
* JavaScript

## DevOps & Cloud

* Git
* GitHub
* GitHub Actions
* Amazon S3
* AWS IAM
* AWS CLI
* YAML

## Development

* VS Code
* Git Bash / PowerShell
* Modern web browser

---

# ✨ Portfolio Features

The website is designed specifically around a **DevOps / Cloud Engineering profile**.

### 🎨 UI & Experience

* Modern dark DevOps dashboard-style interface
* Responsive design
* Smooth scrolling
* Scroll reveal animations
* Hover animations
* Glassmorphism-style cards
* Interactive navigation
* Mobile-friendly navigation
* Cursor interaction effects
* Animated status indicators
* Professional project cards
* Interactive project filtering
* Animated DevOps terminal section

### ☁️ DevOps-Focused Content

The portfolio highlights:

* AWS
* Linux
* Docker
* Docker Compose
* Kubernetes
* Jenkins
* GitHub Actions
* CI/CD
* Infrastructure concepts
* Networking
* Security
* QA & Automation Testing

---

# 📂 Project Structure

```text
portfolio/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── index.html
│
└── README.md
```

---

# ⚙️ Local Setup

## 1. Clone the Repository

```bash
git clone https://github.com/hritikranjan1/hritik-devops-portfolio.git
```

Move into the project directory:

```bash
cd hritik-devops-portfolio
```

---

## 2. Open the Website

No build tool or package installation is required.

Simply open:

```text
index.html
```

in a browser.

Alternatively, use the **Live Server** extension in VS Code.

---

# 🔐 AWS S3 Configuration

The website is hosted using an Amazon S3 bucket configured for static website hosting.

Example:

```text
S3 Bucket
    │
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

The S3 bucket uses:

```text
Static Website Hosting
```

with:

```text
Index Document: index.html
```

---

# 🔑 AWS IAM Configuration

A dedicated IAM identity is used for GitHub Actions deployment.

The deployment identity is granted only the permissions required to manage the portfolio bucket.

Example permissions:

```text
s3:ListBucket
s3:GetObject
s3:PutObject
s3:DeleteObject
```

The bucket-level resource is:

```text
arn:aws:s3:::YOUR_BUCKET_NAME
```

and website objects:

```text
arn:aws:s3:::YOUR_BUCKET_NAME/*
```

### Why IAM?

Using IAM instead of AWS root credentials follows a safer cloud security approach.

The deployment credentials are not stored inside the source code.

---

# 🔒 GitHub Secrets

AWS credentials are stored as **GitHub Repository Secrets**.

The workflow uses:

```text
AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY
AWS_REGION
S3_BUCKET
```

Example:

```yaml
with:
  aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
  aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
  aws-region: ${{ secrets.AWS_REGION }}
```

### Important Security Rule

AWS credentials should NEVER be committed to:

```text
index.html
style.css
script.js
README.md
```

They should only be stored securely through GitHub Secrets or another secrets-management solution.

---

# 🔄 GitHub Actions Workflow

The CI/CD pipeline is defined in:

```text
.github/workflows/deploy.yml
```

Example workflow:

```yaml
name: Deploy Portfolio to AWS S3

on:
  push:
    branches:
      - main

jobs:
  deploy:
    name: Deploy to S3
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ${{ secrets.AWS_REGION }}

      - name: Deploy website to S3
        run: |
          aws s3 sync . s3://${{ secrets.S3_BUCKET }} \
            --delete \
            --exclude ".git/*" \
            --exclude ".github/*"
```

---

# 🧠 Understanding the Workflow

## Step 1 — Checkout

```yaml
uses: actions/checkout@v4
```

Downloads the repository source code into the GitHub Actions runner.

---

## Step 2 — Configure AWS Credentials

```yaml
uses: aws-actions/configure-aws-credentials@v4
```

The action configures AWS authentication using credentials stored in GitHub Secrets.

---

## Step 3 — Deploy to S3

```bash
aws s3 sync . s3://${{ secrets.S3_BUCKET }} --delete
```

The AWS CLI synchronizes the local repository files with the S3 bucket.

The:

```text
--delete
```

option removes files from S3 that no longer exist in the repository.

This helps keep the deployed website synchronized with the GitHub repository.

---

# 🚀 Deployment Process

After the initial setup, deployment is extremely simple.

Make changes:

```bash
git add .
```

Commit:

```bash
git commit -m "Update portfolio"
```

Push:

```bash
git push origin main
```

GitHub Actions automatically starts.

### Pipeline

```text
git push
    ↓
GitHub
    ↓
GitHub Actions
    ↓
Checkout
    ↓
AWS Authentication
    ↓
AWS CLI
    ↓
S3 Sync
    ↓
Updated Website
```

No manual file upload is required.

---

# 🧪 Testing the CI/CD Pipeline

To verify the pipeline:

### 1. Modify the portfolio

For example, change content inside:

```text
index.html
```

### 2. Commit the change

```bash
git add .
git commit -m "Update portfolio content"
```

### 3. Push

```bash
git push origin main
```

### 4. Open GitHub

Go to:

```text
Repository → Actions
```

You should see:

```text
Deploy Portfolio to AWS S3
```

with successful steps:

```text
✓ Checkout repository
✓ Configure AWS credentials
✓ Deploy website to S3
```

### 5. Verify the website

Open the S3 website endpoint and refresh the page.

The new changes should be visible.

---

# 📊 DevOps Concepts Demonstrated

This project demonstrates several practical DevOps concepts.

| Concept                | Implementation |
| ---------------------- | -------------- |
| Version Control        | Git            |
| Source Code Management | GitHub         |
| CI/CD                  | GitHub Actions |
| Cloud                  | AWS            |
| Object Storage         | Amazon S3      |
| Static Hosting         | S3             |
| IAM                    | AWS IAM        |
| Automation             | GitHub Actions |
| Deployment             | AWS CLI        |
| Secrets Management     | GitHub Secrets |
| Configuration          | YAML           |
| Infrastructure         | AWS S3         |
| Continuous Deployment  | Push to `main` |

---

# 🛡️ Security Considerations

Security was considered during the deployment design.

### 1. No AWS credentials in source code

Credentials are stored using GitHub Secrets.

### 2. Dedicated IAM identity

The deployment process uses a dedicated AWS identity rather than the AWS root account.

### 3. Limited permissions

The IAM permissions are restricted to the S3 bucket required by the deployment.

### 4. No secrets in frontend code

The frontend contains only public information.

Sensitive values such as:

```text
AWS Secret Keys
Passwords
API Keys
Database Credentials
```

are not included in the website source code.

---

# 💰 Cost Considerations

The project intentionally uses a lightweight AWS architecture.

```text
GitHub
   ↓
GitHub Actions
   ↓
Amazon S3
```

There is no need for:

```text
EC2
RDS
NAT Gateway
Application Load Balancer
Kubernetes
```

for this static website.

S3 uses pay-as-you-use pricing, so actual AWS cost depends on storage, requests and data transfer.

For a small personal portfolio with low traffic, usage should remain very small, but AWS charges are not guaranteed to be permanently zero.

It is recommended to configure an AWS Budget or billing alert to monitor unexpected usage.

---

# 🌐 Future Improvements

The current deployment intentionally keeps the architecture simple.

Possible future improvements include:

### Phase 1 — HTTPS

Add:

```text
Amazon CloudFront
+
AWS Certificate Manager
```

Architecture:

```text
GitHub
   ↓
GitHub Actions
   ↓
S3
   ↓
CloudFront
   ↓
HTTPS
   ↓
Users
```

### Phase 2 — Custom Domain

Configure:

```text
Route 53
```

with a custom domain.

Example:

```text
https://hritikranjan.in
```

### Phase 3 — Security Improvements

Move from long-lived AWS access keys toward:

```text
GitHub Actions
       ↓
OIDC
       ↓
AWS IAM Role
       ↓
S3
```

This eliminates the need to store long-lived AWS access keys in GitHub Secrets.

### Phase 4 — Quality Gates

Add automated checks before deployment:

```text
Git Push
   ↓
HTML Validation
   ↓
CSS Validation
   ↓
JavaScript Checks
   ↓
Build/Test
   ↓
Deploy
```

---

# 🐛 Troubleshooting

## Website shows Access Denied

Check:

* S3 bucket public-access settings
* Bucket policy
* `s3:GetObject` permission
* Correct bucket name
* Static website hosting configuration

---

## GitHub Actions fails during AWS authentication

Check:

```text
AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY
AWS_REGION
```

Make sure the GitHub Secret names exactly match the workflow.

---

## Files are not updating

Check:

```bash
aws s3 sync
```

and confirm that the workflow is running on:

```text
main
```

Also verify that the correct S3 bucket is configured in:

```text
S3_BUCKET
```

---

## CSS or JavaScript is not loading

Verify the project structure:

```text
index.html
css/style.css
js/script.js
```

and make sure the paths inside `index.html` are correct.

Example:

```html
<link rel="stylesheet" href="css/style.css">
```

and:

```html
<script src="js/script.js"></script>
```

---

# 📸 Project Screenshots

Recommended screenshots for this repository:

```text
docs/
├── portfolio-home.png
├── projects-section.png
├── aws-architecture.png
├── github-actions.png
└── s3-deployment.png
```

Add screenshots here to demonstrate:

* Portfolio homepage
* DevOps projects
* GitHub Actions successful deployment
* S3 bucket
* Live website

---

# 📚 Related DevOps Projects

The portfolio also showcases hands-on DevOps and cloud projects including:

### ☁️ AWS Multi-AZ VPC Blueprint

A highly available two-AZ AWS architecture using:

* VPC
* Public/private subnets
* Internet Gateway
* NAT Gateways
* EC2
* Auto Scaling Group
* Bastion Host
* Application Load Balancer
* Target Groups
* Health checks

---

### 🐳 DevOps Learning Tracker

Three-tier containerized application using:

* Flask
* MySQL
* Nginx
* Docker
* Docker Compose
* Bridge networking
* Persistent volumes
* Health checks
* Environment variables
* Non-root container
* Container resource limits

---

### 💰 Expenses Tracker WebApp

Three-tier application using:

* Spring Boot
* MySQL
* Docker
* Docker Compose
* Spring Security
* CRUD operations
* Filtering
* Persistent volumes
* Container networking

---

### 🚀 Static Portfolio CI/CD

Current project:

```text
GitHub
   ↓
GitHub Actions
   ↓
AWS IAM
   ↓
AWS CLI
   ↓
Amazon S3
   ↓
Live Portfolio
```

---

# 📝 Technical Writing

I document my DevOps learning journey through technical articles covering:

* AWS
* Linux
* Docker
* Kubernetes
* Jenkins
* CI/CD
* GitHub Actions
* CloudWatch
* S3
* VPC
* CloudFormation
* AWS CodePipeline
* AWS CodeBuild
* AWS CodeDeploy
* DevOps interview preparation

📝 **Blog:**
https://hritikdevopsjourney.hashnode.dev/

https://blogs.hritikranjan.in/


---

# 👨‍💻 About Me

**Hritik Ranjan**

Junior DevOps Engineer with hands-on experience in:

```text
AWS
Linux
Docker
CI/CD
Git/GitHub
Jenkins
Kubernetes
CloudWatch
AWS CLI
```

I also have professional experience in:

```text
QA Engineering
Manual Testing
API Testing
SQL
Playwright
Selenium
```

My QA background has strengthened my debugging, release-validation and issue-isolation skills, while my information-security experience has built a strong foundation in Linux, networking and troubleshooting.

I am currently focused on building practical **DevOps and Cloud Engineering** skills through hands-on projects and continuous learning.

---

# 🎓 Education

**Bachelor of Technology — Computer Science**

Maharshi Dayanand University
Rohtak, Haryana, India

**May 2021 – May 2025**

---

# 🏆 Achievements

* 🥈 2nd Position — Tech Sampath 2024
* 🥉 3rd Position — Techno Vision 2022

---

# 📬 Connect With Me

### 💼 LinkedIn

https://www.linkedin.com/in/hritikranjan1/

### 💻 GitHub

https://github.com/hritikranjan1

### 📝 Blog

https://hritikdevopsjourney.hashnode.dev/

https://blogs.hritikranjan.in/

### 🌐 Portfolio

devops.hritikranjan.in

---

# ⭐ Why This Project Matters

This project is intentionally simple from an infrastructure perspective, but it demonstrates an important DevOps principle:

> **Automate repetitive deployment work and make releases consistent.**

Instead of manually uploading files to an S3 bucket after every change, the deployment process is automated through GitHub Actions.

```text
Before:

Code Change
    ↓
Manual Upload
    ↓
S3
```

```text
After:

Code Change
    ↓
git push
    ↓
GitHub Actions
    ↓
Automated Deployment
    ↓
S3
    ↓
Live Website
```

This approach reduces manual effort and provides a repeatable deployment process.

---

# 🧩 Most Awkward Requirement to Get Working

The most awkward part of this project was getting the **GitHub Actions → AWS S3 deployment** working correctly while keeping AWS credentials out of the repository.

Initially, the website could be hosted successfully from S3, but automated deployment required several pieces to work together correctly: the S3 static website configuration, IAM permissions, GitHub Secrets, AWS credential configuration and the AWS CLI `s3 sync` command.

The main challenge was making sure the IAM identity had enough permission to update the portfolio bucket without unnecessarily giving it broad AWS access.

After configuring the dedicated IAM permissions and GitHub Secrets, the workflow was able to authenticate with AWS and automatically synchronize the repository contents to S3 whenever changes were pushed to the `main` branch.

The final deployment flow became:

```text
Git Push
   ↓
GitHub Actions
   ↓
AWS Authentication
   ↓
AWS S3 Sync
   ↓
Live Portfolio
```

This was also the most valuable part of the project because it turned the portfolio from a manually hosted website into a small, practical **continuous deployment project**.

---

# 📌 Key Takeaways

Through this project, I practiced:

* Git repository management
* Git branching and commits
* GitHub Actions workflows
* CI/CD fundamentals
* AWS IAM
* AWS S3
* AWS CLI
* Static website hosting
* GitHub Secrets
* Automated deployments
* Basic cloud security
* Troubleshooting deployment failures

---

# 🚀 Future Goal

The next evolution of this project is to move toward a more production-oriented architecture:

```text
Developer
    ↓
GitHub
    ↓
GitHub Actions
    ↓
Automated Tests
    ↓
OIDC Authentication
    ↓
AWS IAM Role
    ↓
S3
    ↓
CloudFront
    ↓
Route 53
    ↓
HTTPS
    ↓
Users
```

This will provide a stronger demonstration of:

**CI/CD + Cloud + Security + Infrastructure + Automation**

---

## 📄 License

This project is primarily a personal portfolio project.

You are welcome to use the structure and ideas for learning purposes.

---

⭐ **If you find this project useful, consider giving the repository a star!**

**Built with HTML, CSS, JavaScript, GitHub Actions & AWS S3.**
