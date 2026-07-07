# StudySync - Collaborative Notes Application

A modern, real-time collaborative note-taking application with AWS backend.

## 🚀 Features

- 📝 Rich text note editor with formatting
- 🔐 Secure authentication via AWS Cognito
- ☁️ Cloud storage with AWS Lambda + API Gateway
- 🌓 Dark/Light theme support
- 👥 Share notes with collaborators
- 🏷️ Tagging system
- 📱 Fully responsive design

## 🛠️ Tech Stack

**Frontend:**
- Vanilla JavaScript (ES6+)
- HTML5 & CSS3
- Font Awesome Icons

**Backend (AWS):**
- AWS Cognito (Authentication)
- AWS Lambda (Serverless functions)
- AWS API Gateway (REST API)
- AWS DynamoDB (Database)

## 📋 Prerequisites

- AWS Account with configured:
  - Cognito User Pool
  - API Gateway
  - Lambda Functions
  - DynamoDB Tables

## 🔧 Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/studysync.git
cd studysync
```

### 2. Configure AWS credentials

Copy the example config file:
```bash
cp config.example.js config.js
```

Edit `config.js` with your AWS credentials:
```javascript
window.ENV = {
  COGNITO_REGION: "eu-north-1",  // Your AWS region
  COGNITO_USER_POOL_ID: "eu-north-1_XXXXXXXXX",  // Your Cognito User Pool ID
  COGNITO_CLIENT_ID: "your-client-id-here",  // Your Cognito App Client ID
  COGNITO_DOMAIN: "https://your-domain.auth.eu-north-1.amazoncognito.com",
  API_ENDPOINT: "https://your-api-id.execute-api.eu-north-1.amazonaws.com/prod"
};
```

### 3. Run locally

Use any local server:

**Option A: Python**
```bash
python -m http.server 8080
```

**Option B: Node.js**
```bash
npx http-server -p 8080
```

**Option C: VS Code Live Server**
- Install "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

### 4. Open in browser

Navigate to: `http://localhost:8080`

## 🔐 Security Notes

⚠️ **NEVER commit `config.js` to GitHub!**

- All sensitive credentials are in `config.js` (already in .gitignore)
- Use `config.example.js` as a template for others
- Always use HTTPS in production
- Rotate credentials if exposed

## 📁 Project Structure
```
studysync/
├── index.html           # Main HTML file
├── styles.css           # All styling
├── script.js            # Frontend logic
├── auth.js              # Authentication & API calls
├── config.example.js    # Config template (safe to commit)
├── config.js            # Actual config (DO NOT COMMIT)
├── .gitignore           # Files to ignore
└── README.md            # This file
```

## 🔗 AWS Resources Required

### Cognito User Pool
- User sign-up/sign-in
- OAuth 2.0 flows enabled
- App client configured

### API Gateway
- REST API with Cognito Authorizer
- CORS enabled
- Endpoints:
  - `GET /notes` - List all notes
  - `POST /notes` - Create note
  - `PUT /notes/{id}` - Update note
  - `DELETE /notes/{id}` - Delete note

### Lambda Functions
- Node.js runtime
- Connected to API Gateway
- IAM role with DynamoDB permissions

### DynamoDB
- Table: `StudySync-Notes`
- Primary key: `user_id` (String)
- Sort key: `note_id` (String)

## 🐛 Known Issues

- None currently

## 📝 To-Do

- [ ] Add file attachments
- [ ] Export notes to PDF/Markdown
- [ ] Real-time collaboration
- [ ] Mobile app

## 📄 License

MIT License

## 👤 Author

Cheralathan M

## 🙏 Acknowledgments

- Font Awesome for icons
- AWS for cloud infrastructure

## Deployment Status

This project was originally built on AWS using Amazon S3, AWS Lambda, Amazon Cognito, API Gateway, and DynamoDB. The original cloud resources used during development are no longer active, so this repository is shared as a source-code and architecture project rather than a live deployment.
