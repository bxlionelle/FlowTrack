// Used for development (ng serve)

export const environment = {
  production: false,
  // 🟢 IMPORTANT: This is the URL your Angular code will use
  // It points to the NGINX container's exposed host port (8082).
  apiUrl: 'http://localhost:8082/api', 
};