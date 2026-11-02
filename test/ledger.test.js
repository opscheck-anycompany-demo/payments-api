import { test } from "node:test";
import assert from "node:assert/strict";
import { balance, formatCents } from "../src/ledger.js";

test("balance adds credits and subtracts debits", () => {
  assert.equal(balance([{ type: "credit", cents: 500 }, { type: "debit", cents: 120 }]), 380);
});

test("formatCents pads cents", () => {
  assert.equal(formatCents(1205), "12.05");
  assert.equal(formatCents(-7), "-0.07");
});
