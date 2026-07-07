// auth.js
import { UserManager } from "https://cdn.jsdelivr.net/npm/oidc-client-ts@2.2.5/+esm";

// Check if config is loaded
if (typeof window.ENV === 'undefined') {
  console.error('❌ Config not loaded! Make sure config.js is included in index.html');
  alert('Configuration error. Please check console.');
}

// Use environment variables from config.js
const cognitoAuthConfig = {
  authority: `https://cognito-idp.${window.ENV.COGNITO_REGION}.amazonaws.com/${window.ENV.COGNITO_USER_POOL_ID}`,
  client_id: window.ENV.COGNITO_CLIENT_ID,
  redirect_uri: window.location.origin + "/",
  response_type: "code",
  scope: "phone openid email"
};

export const userManager = new UserManager(cognitoAuthConfig);

export async function signOutRedirect() {
  const clientId = window.ENV.COGNITO_CLIENT_ID;
  const logoutUri = window.location.origin + "/";
  const cognitoDomain = window.ENV.COGNITO_DOMAIN;
  
  try {
    await userManager.removeUser();
  } catch (err) {
    console.error("Failed to remove local user session:", err);
  }
  
  window.location.href =
    `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutUri)}`;
}

// Helper function to get API endpoint
export function getApiEndpoint() {
  return window.ENV.API_ENDPOINT;
}

// Helper function to make authenticated API calls
export async function callApi(endpoint, options = {}) {
  const user = await userManager.getUser();
  
  if (!user || user.expired) {
    throw new Error('User not authenticated');
  }
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${user.access_token}`
    }
  };
  
  const mergedOptions = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers
    }
  };
  
  const response = await fetch(`${window.ENV.API_ENDPOINT}${endpoint}`, mergedOptions);
  
  if (!response.ok) {
    throw new Error(`API call failed: ${response.statusText}`);
  }
  
  return response.json();
}

// Expose functions globally for use in classic scripts (like script.js)
window.auth = {
  userManager,
  signOutRedirect,
  getApiEndpoint,
  callApi
};