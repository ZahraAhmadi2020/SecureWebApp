# АхмадиЗахра# 207. Практика. безопасности - Trivy

## Description
The **Trivy** tool was used to scan for vulnerabilities and secrets in the Snake game project files. This tool is used in DevSecOps to identify CVEs and sensitive secrets.

## Settings
1. Trivy was installed on the system.
2. The Node.js project with dependencies `express@4.17.1`, `lodash@4.17.15`, and `moment@2.29.1` was scanned.
3. The scan was performed with the command `trivy fs .`.

## Results
Trivy detected 15 vulnerabilities (9 HIGH, 2 MEDIUM, 4 LOW) in dependencies and 2 sensitive secrets (GitHub token and Stripe key) in `secret.js`. The report screenshot is in `Report.png` and the full output is in `trivy-report.txt`.
