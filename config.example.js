// config.example.js
// This is a template. Copy this to config.js and fill in your actual values.

window.ENV = {
  // AWS Cognito Configuration
  COGNITO_REGION: "eu-north-1",                    // e.g., "eu-north-1"
  COGNITO_USER_POOL_ID: "eu-north-1_XXXXXXXXX",           // e.g., "eu-north-1_XXXXXXXXX"
  COGNITO_CLIENT_ID: "your-cognito-client-id-here",                  // e.g., "your-cognito-client-id-here"
  COGNITO_DOMAIN: "https://your-app.auth.eu-north-1.amazoncognito.com",                // e.g., "https://your-app.auth.eu-north-1.amazoncognito.com"
  
  // API Gateway Configuration (your Lambda backend)
  API_ENDPOINT: "https://your-api-id.execute-api.eu-north-1.amazonaws.com/prod"                  // e.g., "https://your-api-id.execute-api.eu-north-1.amazonaws.com/prod"
};