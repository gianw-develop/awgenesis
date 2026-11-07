const test = require("node:test");
const assert = require("node:assert/strict");
const { validatePostPaymentAmount, fulfillPaidPaymentLinkSession } = require("../src/postPaymentFulfillment");

const ladder = [...Array.from({ length: 30 }, (_, index) => index + 6), 43, 44, 45, 46, 47, 48, 49]
  .map((price) => ({ name: `Service ${price}`, price, stripePriceId: `price_${price}` }));

test("approved 37-service ladder represents every whole USD amount from $6-$200", async () => {
  const { chooseExactCombination } = require("../src/preorderAlgorithm");
  for (let dollars = 6; dollars <= 200; dollars += 1) {
    const result = chooseExactCombination(dollars * 100, [], 5, ladder);
    assert.ok(result, `$${dollars} must be representable`);
    assert.equal(result.items.reduce((sum, item) => sum + item.unitAmountCents, 0), dollars * 100);
    assert.equal(new Set(result.items.map((item) => item.stripePriceId)).size, result.items.length);
  }
});

test("post-payment amount gate accepts cents and rejects out-of-range totals", () => {
  assert.equal(validatePostPaymentAmount(600), true);
  assert.equal(validatePostPaymentAmount(20000), true);
  assert.equal(validatePostPaymentAmount(599), true);
  assert.equal(validatePostPaymentAmount(601), true);
  assert.equal(validatePostPaymentAmount(20100), false);
});

test("paid approved Payment Link creates itemized invoice and attaches original payment once", async () => {
  const calls = [];
  const stripe = {
    invoices: {
      create: async (payload, opts) => (calls.push(["invoice", payload, opts]), { id: "in_1" }),
      finalizeInvoice: async (id, payload, opts) => (calls.push(["finalize", id, payload, opts]), { id }),
      attachPayment: async (id, payload, opts) => (calls.push(["attach", id, payload, opts]), {}),
      retrieve: async () => ({ id: "in_1", status: "paid", amount_remaining: 0, invoice_pdf: "https://invoice.test/pdf" }),
    },
    invoiceItems: { create: async (payload, opts) => (calls.push(["item", payload, opts]), {}) },
    refunds: { create: async () => { throw new Error("must not refund"); } },
  };
  const persisted = [];
  const result = await fulfillPaidPaymentLinkSession({ id: "cs_1", payment_link: "plink_1", payment_status: "paid", currency: "usd", amount_total: 8000, customer: "cus_1", payment_intent: "pi_1" }, stripe, { allowedPaymentLinkIds: ["plink_1"], products: ladder, persist: async (_session, fields) => persisted.push(fields) });
  assert.equal(result.status, "delivery_pending");
  assert.equal(calls.filter(([type]) => type === "attach").length, 1);
  assert.deepEqual(calls.find(([type]) => type === "attach")[2], { payment_intent: "pi_1" });
  assert.equal(calls.filter(([type]) => type === "item").length, result.selected.items.length);
  const firstItemPayload = calls.find(([type]) => type === "item")[1];
  assert.match(firstItemPayload.pricing.price, /^price_/);
  assert.equal("price" in firstItemPayload, false);
  assert.deepEqual(persisted.map((entry) => entry.status), ["allocating", "delivery_pending"]);
});


test("unapproved Payment Links are rejected", async () => {
  await assert.rejects(() => fulfillPaidPaymentLinkSession({ id: "cs_x", payment_link: "plink_other", payment_status: "paid", currency: "usd", amount_total: 8000 }, {}, { allowedPaymentLinkIds: ["plink_1"], products: ladder, persist: async () => {} }), /approved permanent Payment Link/);
});
for (const total of [501,1580,2010,19999]) test("cent payment retained and invoiced exactly: " + total, async () => {
  const session = { id: "cs_cent", payment_link: "plink_test", payment_status: "paid", currency: "usd", amount_total: total, customer: "cus_test", payment_intent: "pi_test" };
  let stored, attached = 0, items = 0, refunded = false;
  const stripe = {
    paymentIntents: { retrieve: async () => ({ latest_charge: { paid: true, refunded, amount_refunded: refunded ? total : 0 }, amount_received: total, currency: "usd" }) },
    checkout: { sessions: { listLineItems: async () => ({ data: [{ price: { product: "prod_original", id: "price_open" }, description: "Original service", quantity: 1, amount_total: total, amount_subtotal: total }] }) } },
    invoices: { create: async () => ({ id: "in_test" }), finalizeInvoice: async () => ({ id: "in_test" }), attachPayment: async (_, p) => { assert.equal(p.payment_intent, "pi_test"); attached++; }, retrieve: async () => ({ id: "in_test", status: "paid", amount_remaining: 0 }) },
    invoiceItems: { create: async (p) => { assert.deepEqual(p.price_data, { currency: "usd", product: "prod_original", unit_amount: total }); items++; } }
  };
  const options = { allowedPaymentLinkIds: ["plink_test"], persist: async (_, p) => { stored = p; }, lookup: async () => stored };
  await fulfillPaidPaymentLinkSession(session, stripe, options);
  await fulfillPaidPaymentLinkSession(session, stripe, options);
  assert.equal(attached, 1); assert.equal(items, 1);
  stored = null; refunded = true;
  assert.equal((await fulfillPaidPaymentLinkSession(session, stripe, options)).ignored, true);
  assert.equal(items, 1);
});
