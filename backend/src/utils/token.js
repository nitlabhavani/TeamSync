const jwt = require("jsonwebtoken");

const TEST_ONLY_SECRETS = {
  JWT_SECRET: "test-only-jwt-secret",
  REFRESH_TOKEN_SECRET: "test-only-refresh-secret",
};

/**
 * Resolves a required auth secret from the environment.
 * Rejects missing or unedited "replace-with*" placeholder values outside tests.
 */
function getSecret(name) {
  const value = process.env[name];
  if (typeof value === "string" && value.trim() && !value.trim().startsWith("replace-with")) {
    return value;
  }
  if (process.env.NODE_ENV === "test") {
    return TEST_ONLY_SECRETS[name] || `test-only-${name.toLowerCase()}`;
  }
  throw new Error(
    `Missing or placeholder ${name} environment variable. Set a strong random secret (e.g. via \`openssl rand -hex 32\`).`
  );
}

/**
 * Validates that both JWT secrets are configured (and >= 32 chars in production).
 */
function assertAuthConfig() {
  for (const name of ["JWT_SECRET", "REFRESH_TOKEN_SECRET"]) {
    const secret = getSecret(name);
    if (process.env.NODE_ENV === "production" && secret.length < 32) {
      throw new Error(`${name} must be at least 32 characters in production.`);
    }
  }
}

const signAccessToken = (user) =>
  jwt.sign(
    { sub: String(user._id), role: user.role, email: user.email },
    getSecret("JWT_SECRET"),
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );

const signRefreshToken = (user) =>
  jwt.sign({ sub: String(user._id) }, getSecret("REFRESH_TOKEN_SECRET"), {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || "30d",
  });

const verifyAccessToken = (token) =>
  jwt.verify(token, getSecret("JWT_SECRET"));

const verifyRefreshToken = (token) =>
  jwt.verify(token, getSecret("REFRESH_TOKEN_SECRET"));

module.exports = {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  getSecret,
  assertAuthConfig,
};
