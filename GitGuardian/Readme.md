# АхмадиЗахра# 207. Практика. безопасности - GitGuardian

## Description
The **GitGuardian** tool was used to scan for secrets in the Snake game code. This tool is used in DevSecOps to prevent sensitive information from leaking.

## Settings
1. The `secret.js` file was created with several fake API Keys (AWS key, GitHub token, and public key).
2. The GitGuardian CLI was installed and connected to the user account.
3. The scan was performed with the command `ggshield secret scan path . --recursive`.

## Results
GitGuardian detected a fake GitHub Personal Access Token in the `secret.js` file. The report screenshot is in `Report.png`.
