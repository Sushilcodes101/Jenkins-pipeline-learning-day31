# Jenkins CI Pipeline – Automated Testing & Build Automation

A hands-on **Continuous Integration (CI) project** using Jenkins, GitHub, Node.js, and npm. This project demonstrates how software teams automate source-code checkout, dependency installation, automated testing, application packaging, credential management, and build artifact archiving.

The project simulates an e-commerce order-pricing application where Jenkins automatically validates business logic before producing a build artifact.

## Project Overview

In a real development environment, developers frequently push code changes to a shared Git repository. Those changes need to be tested before they are accepted or released.

This project implements a Jenkins Declarative Pipeline that automates the CI workflow:

**GitHub → Jenkins → Install Dependencies → Automated Tests → Build → Artifact Archiving**

It also demonstrates pipeline failure handling by intentionally introducing an error into the order-discount calculation and verifying that Jenkins stops subsequent stages.

## Technologies Used

| Technology | Purpose |
|---|---|
| Jenkins | CI pipeline automation |
| Git & GitHub | Source-code version control |
| Node.js | Application runtime |
| npm | Dependency and package management |
| JavaScript | Application and test code |
| Jenkins Credentials | Secure credential binding |
| Linux / Ubuntu | Jenkins execution environment |

## Project Architecture

```text
Developer
    |
    | Git commit and push
    v
GitHub Repository
    |
    | Jenkins SCM checkout
    v
Jenkins Declarative Pipeline
    |
    +---- Checkout
    |
    +---- Install Dependencies
    |         |
    |         +---- npm ci
    |
    +---- Automated Testing
    |         |
    |         +---- npm test
    |
    +---- Build
    |         |
    |         +---- npm run build
    |
    +---- Archive Artifact
    |         |
    |         +---- .tgz package
    |
    +---- Credentials Test
              |
              +---- Jenkins credential binding
```

## Repository Structure

```text
testing-lab/
│
├── src/
│   └── calculator.js
│
├── test/
│   └── calculator.test.js
│
├── dist/
│   └── testing-lab-1.0.0.tgz
│
├── package.json
├── package-lock.json
├── Jenkinsfile
└── README.md
```

`dist/` is generated during the build and its package is archived by Jenkins. It does not need to be committed to Git.

## Application: E-commerce Order Pricing

The application simulates an order-pricing calculation for an online shopping platform.

Example order:

| Product | Price | Quantity | Total |
|---|---:|---:|---:|
| Laptop | $800 | 1 | $800 |
| Mouse | $50 | 1 | $50 |
| Keyboard | $100 | 1 | $100 |
| **Subtotal** | | | **$950** |

With a 10% discount:

```text
Subtotal:          $950
Discount:           10%
Discount Amount:    $95
Final Price:       $855
```

### Application Functions

The application implements:

- `calculateSubtotal()` – calculates the total price of order items.
- `calculateDiscount()` – calculates the discount amount.
- `calculateFinalPrice()` – calculates the final order price after discount.

### Automated Tests

The project uses Node.js's built-in test runner (`node:test`) and assertion module (`node:assert`).

Test cases include:

1. Order subtotal calculation.
2. Discount calculation.
3. Final order price calculation.
4. Zero discount handling.
5. 100% discount handling.
6. Negative discount validation.
7. Discount above 100% validation.

## Jenkins Pipeline

The pipeline is implemented using a Declarative Jenkinsfile.

### Pipeline Stages

| Stage | Description |
|---|---|
| Checkout | Retrieves source code from GitHub. |
| Verify Environment | Checks the Node.js and npm versions. |
| Install Dependencies | Installs dependencies using `npm ci`. |
| Test | Executes automated tests using `npm test`. |
| Build | Packages the application using `npm run build`. |
| Credentials Test | Demonstrates secure Jenkins credential binding. |
| Post Actions | Reports pipeline success or failure. |

### Jenkins Features Demonstrated

- Declarative Pipeline syntax.
- Jenkinsfile stored in GitHub.
- Pipeline stages and steps.
- Agent configuration.
- Environment variables.
- Node.js tool configuration through the Jenkins NodeJS plugin.
- Jenkins credentials and `withCredentials`.
- Build artifact archiving using `archiveArtifacts`.
- Pipeline success and failure handling through `post`.
- Git-based source-code checkout.

## Running the Project Locally

### Prerequisites

- Git
- Node.js 22 or compatible version
- npm

### Clone the Repository

```bash
git clone https://github.com/Sushilcodes101/Jenkins-pipeline-learning-day31.git

cd Jenkins-pipeline-learning-day31
```

### Install Dependencies

```bash
npm ci
```

### Run Automated Tests

```bash
npm test
```

### Build the Application

```bash
npm run build
```

### Verify Build Artifact

```bash
ls -lh dist/
```

Expected output:

```text
dist/
└── testing-lab-1.0.0.tgz
```

## Jenkins Configuration

To execute the pipeline:

1. Install Jenkins.
2. Install the Jenkins Git and NodeJS plugins.
3. Configure a Node.js 22 installation in **Manage Jenkins → Tools**.
4. Configure a Jenkins Secret Text credential with the ID `demo-api-token` for the credential-binding demonstration.
5. Create a Pipeline job.
6. Select **Pipeline script from SCM**.
7. Select Git and provide the repository URL.
8. Set the branch to `*/main`.
9. Set the script path to `Jenkinsfile`.
10. Save and run the pipeline.

The configured Node.js installation name must match the name referenced in the Jenkinsfile.

## Failure Handling Demonstration

A CI pipeline should prevent incorrect code from progressing to later stages.

To demonstrate this, the discount calculation was intentionally modified:

**Incorrect implementation:**

```javascript
return subtotal * (discountPercentage / 50);
```

This caused the discount calculation to produce an incorrect result.

The automated tests detected the issue, and Jenkins marked the Test stage as failed.

Expected pipeline behavior:

```text
Checkout                  SUCCESS
Verify Environment        SUCCESS
Install Dependencies      SUCCESS
Test                      FAILURE
Build                     SKIPPED
Credentials Test          SKIPPED
Post Actions              EXECUTED
```

After correcting the calculation:

```javascript
return subtotal * (discountPercentage / 100);
```

The tests passed and the pipeline completed successfully.

This demonstrates automated error detection and pipeline failure handling.

## Build Artifacts

After a successful pipeline execution, Jenkins archives the generated package:

```text
dist/testing-lab-1.0.0.tgz
```

The pipeline uses:

```groovy
archiveArtifacts artifacts: 'dist/*.tgz',
                 fingerprint: true
```

This makes the build artifact available from the Jenkins build page.

## Key Learning Outcomes

Through this project, I practised:

- Building CI pipelines using Jenkins Declarative Pipeline.
- Integrating Jenkins with GitHub.
- Automating Node.js application testing.
- Managing dependencies with npm.
- Configuring Node.js tools in Jenkins.
- Managing credentials securely through Jenkins.
- Generating and archiving build artifacts.
- Understanding CI failure handling and debugging.
- Using Git to manage application changes and pipeline updates.

## Future Improvements

Possible extensions to this project:

- Configure GitHub webhooks for automatic pipeline triggers.
- Add SonarQube for static code analysis.
- Build Docker images for the application.
- Push images to Docker Hub or another container registry.
- Add integration testing.
- Deploy the application to a staging environment.
- Extend deployment to Kubernetes.
- Add monitoring with Prometheus and Grafana.

## Author

**Sushil**

Electronics and Communication Engineering | DevOps Learner

GitHub: [Sushilcodes101](https://github.com/Sushilcodes101)

---

*This project was developed as part of my hands-on DevOps learning journey to understand Jenkins CI/CD concepts and practical pipeline automation.*
