import test from "node:test";
import assert from "node:assert/strict";

import { securityHeaders } from "../src/middleware/securityHeaders.js";
import { createRateLimiter } from "../src/middleware/rateLimiter.js";
import { validateBody } from "../src/middleware/validateRequest.js";
import { authorize } from "../src/middleware/authMiddleware.js";
import { notFound } from "../src/middleware/notFound.js";
import { errorHandler } from "../src/middleware/errorHandler.js";
import { validateRegister, validateLogin } from "../src/utils/validator.js";
import { AppError } from "../src/utils/AppError.js";

function createMockRes() {
  return {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(key, value) {
      this.headers[key] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

test("securityHeaders sets expected baseline security headers", () => {
  const req = {};
  const res = createMockRes();
  let nextCalled = false;

  securityHeaders(req, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, true);
  assert.equal(res.headers["X-Content-Type-Options"], "nosniff");
  assert.equal(res.headers["X-Frame-Options"], "DENY");
  assert.equal(res.headers["Referrer-Policy"], "strict-origin-when-cross-origin");
});

test("createRateLimiter allows requests up to max and blocks excess with 429", () => {
  const limiter = createRateLimiter({ windowMs: 60_000, max: 2, message: "Too fast" });
  const req = { ip: "127.0.0.1", baseUrl: "/api/auth" };

  const errs = [];
  for (let i = 0; i < 3; i += 1) {
    const res = createMockRes();
    limiter(req, res, (err) => errs.push(err ?? null));
  }

  assert.equal(errs[0], null);
  assert.equal(errs[1], null);
  assert.ok(errs[2] instanceof AppError);
  assert.equal(errs[2].status, 429);
  assert.equal(errs[2].message, "Too fast");
});

test("validateBody forwards AppError(400) on invalid registration payload", () => {
  const middleware = validateBody(validateRegister);
  const req = {
    body: {
      name: "Ritesh Chand",
      email: "ritesh@example.com",
      password: "Password123",
      confirmPassword: "Password123",
      acceptedTerms: false,
    },
  };
  const res = createMockRes();
  let capturedError = null;

  middleware(req, res, (err) => {
    capturedError = err;
  });

  assert.ok(capturedError instanceof AppError);
  assert.equal(capturedError.status, 400);
  assert.match(capturedError.message, /Terms and Conditions/i);
});

test("validateLogin accepts valid credentials and rejects missing fields", () => {
  assert.equal(
    validateLogin({ email: "user@example.com", password: "Password123" }),
    null
  );
  assert.equal(
    validateLogin({ email: "", password: "" }),
    "Email and password are required"
  );
});

test("authorize allows matching roles and throws 403 otherwise", () => {
  const guard = authorize("admin");
  const res = createMockRes();
  let nextCalled = false;

  guard({ user: { id: 1, role: "admin" } }, res, () => {
    nextCalled = true;
  });
  assert.equal(nextCalled, true);

  assert.throws(
    () => guard({ user: { id: 2, role: "user" } }, res, () => {}),
    (err) => err instanceof AppError && err.status === 403
  );
});

test("notFound and errorHandler return structured JSON error responses", () => {
  const res404 = createMockRes();
  notFound({ method: "GET", originalUrl: "/api/unknown" }, res404);
  assert.equal(res404.statusCode, 404);
  assert.match(res404.body.message, /GET \/api\/unknown/);

  const resErr = createMockRes();
  errorHandler(new AppError("Unauthorized", 401), {}, resErr, () => {});
  assert.equal(resErr.statusCode, 401);
  assert.deepEqual(resErr.body, { message: "Unauthorized" });
});
