import test from "node:test";
import assert from "node:assert/strict";
import { resolveMongoUri } from "../src/config/db.js";

test("resolveMongoUri uses MONGO_URI when present", () => {
  process.env.MONGO_URI = "mongodb://primary.example/test";
  delete process.env.MONGODB_URI;
  delete process.env.MONGO_URL;

  assert.equal(resolveMongoUri(), "mongodb://primary.example/test");
});

test("resolveMongoUri falls back to MONGODB_URI", () => {
  delete process.env.MONGO_URI;
  process.env.MONGODB_URI = "mongodb://fallback.example/test";
  delete process.env.MONGO_URL;

  assert.equal(resolveMongoUri(), "mongodb://fallback.example/test");
});

test("resolveMongoUri throws when no connection string is configured", () => {
  delete process.env.MONGO_URI;
  delete process.env.MONGODB_URI;
  delete process.env.MONGO_URL;

  assert.throws(() => resolveMongoUri(), /MongoDB connection URI is not defined/);
});
