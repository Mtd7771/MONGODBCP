# Node.js Checkpoint Exercises

This repository contains 5 Node.js exercises as part of a learning checkpoint.

## Exercises Completed:

### 1. hello-world.js
- **Purpose**: Print "HELLO WORLD" to the console
- **Run**: `node hello-world.js`

### 2. server.js
- **Purpose**: Create a server that runs on port 3000 and responds with HTML
- **Run**: `node server.js`
- **Test**: Visit http://localhost:3000 in your browser

### 3. file-system.js
- **Purpose**: 
  - Create "welcome.txt" containing "Hello Node"
  - Read and console.log data from welcome.txt
- **Run**: `node file-system.js`

### 4. password-generator.js
- **Purpose**: Generate random passwords using the generate-password package
- **Dependencies**: `npm install generate-password`
- **Run**: `node password-generator.js`

### 5. email-sender.js
- **Purpose**: Send emails using nodemailer package
- **Dependencies**: `npm install nodemailer`
- **Run**: `node email-sender.js`
- **Note**: Requires email configuration:
  1. Replace "your-email@gmail.com" with your actual email
  2. Use an app password (not your regular password)
  3. For Gmail, enable 2-factor authentication and generate an app password

## Installation
All dependencies are already installed. The package.json file was created with:
```bash
npm init -y
npm install generate-password
npm install nodemailer
```

## Files Created:
- hello-world.js
- server.js
- file-system.js
- password-generator.js
- email-sender.js
- welcome.txt (created by file-system.js)
- package.json
- package-lock.json
- node_modules/ (dependencies)

All exercises have been tested and are working correctly!
