const env = {
  API_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1",
  SOCKET_URL: process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3001",
  IMAGE_URL: process.env.NEXT_PUBLIC_IMAGE_URL || "http://localhost:3001",
  APP_ENV: process.env.NEXT_PUBLIC_APP_ENv || "development",
} as const;

export default env;
