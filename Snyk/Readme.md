# АхмадиЗахра# 207. Практика. безопасности - Snyk

## Description
The **Snyk** tool was used to scan the dependencies of the Snake game. Snyk is used in DevSecOps to detect vulnerabilities in dependencies and code.

## Settings
1. The Node.js project was built with the `express@4.17.1` dependency.
2. The Snyk CLI was installed and connected with the user account.
3. The scan was performed with the `snyk test` command.

## Results
Snyk detected 9 vulnerabilities in `express@4.17.1`, including XSS, ReDoS, and Prototype Poisoning. The report screenshot is in `Report.png`.
