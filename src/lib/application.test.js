import { test } from "node:test";
import assert from "node:assert/strict";
import {
  applicationText,
  emptyApplication,
  getAttribution,
  normalizePhone,
  validateStep,
} from "./application.js";

test("Indian phone numbers accept country code and reject invalid prefixes", () => {
  assert.equal(normalizePhone("+91 98765 43210"), "9876543210");
  const values = {
    ...emptyApplication,
    name: "Test Visitor",
    phone: "+91 9876543210",
    email: "visitor@example.com",
    city: "Surat, Gujarat",
    role: "Gym owner",
  };
  assert.deepEqual(validateStep(0, values), {});
  assert.ok(validateStep(0, { ...values, phone: "1234567890" }).phone);
  assert.ok(validateStep(0, { ...values, email: "invalid" }).email);
});

test("brand plan requires a product and qualification information", () => {
  assert.ok(validateStep(1, emptyApplication).products);
  const values = {
    ...emptyApplication,
    products: ["Isolate"],
    launch: "1–3 months",
    budget: "Discuss on call",
    quantity: "Need guidance",
    brandReady: "Not yet",
  };
  assert.deepEqual(validateStep(1, values), {});
});

test("visit rejects closed batches, invalid alternates, duplicate dates and missing consent", () => {
  const batches = [
    { id: "open", seatsLeft: 3 },
    { id: "full", seatsLeft: 0 },
  ];
  const values = {
    ...emptyApplication,
    batch: "open",
    people: "2",
    travellingFrom: "Surat",
    consent: true,
  };
  assert.deepEqual(validateStep(2, values, batches), {});
  assert.ok(validateStep(2, { ...values, batch: "full" }, batches).batch);
  assert.ok(
    validateStep(2, { ...values, alternate1: "full" }, batches).alternate1,
  );
  assert.ok(
    validateStep(2, { ...values, alternate1: "open" }, batches).alternate1,
  );
  assert.ok(validateStep(2, { ...values, consent: false }, batches).consent);
  assert.ok(validateStep(2, { ...values, people: "4" }, batches).people);
});

test("without a published calendar, a real future date is required", () => {
  const values = {
    ...emptyApplication,
    batch: "2099-12-20",
    people: "1",
    travellingFrom: "Surat",
    consent: true,
  };
  assert.deepEqual(validateStep(2, values), {});
  assert.ok(validateStep(2, { ...values, batch: "2020-01-01" }).batch);
  assert.ok(validateStep(2, { ...values, batch: "stale-batch-id" }).batch);
  assert.ok(validateStep(2, { ...values, batch: "2099-02-31" }).batch);
});

test("attribution only captures supported campaign keys", () => {
  const result = getAttribution(
    "?utm_source=instagram&utm_campaign=factory&name=private",
  );
  assert.equal(result.utm_source, "instagram");
  assert.equal(result.utm_campaign, "factory");
  assert.equal(result.name, undefined);
});

test("email handoff includes products, visit preferences and consent", () => {
  const text = applicationText({
    ...emptyApplication,
    name: "Test Visitor",
    products: ["Whey concentrate", "Creatine"],
    batch: "2099-12-20",
  });
  assert.match(text, /Whey concentrate, Creatine/);
  assert.match(text, /Preferred batch \/ date: 2099-12-20/);
  assert.match(text, /subject to screening/);
  assert.match(text, /Consent to contact and WhatsApp updates: Yes/);
  assert.doesNotMatch(text, /companyFax/);
});
