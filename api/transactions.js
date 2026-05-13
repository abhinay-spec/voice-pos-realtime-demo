import { randomUUID } from "node:crypto";

function total(items) {
  return items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
}

export default function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = req.body || {};
  const transaction = {
    id: `txn_${randomUUID().slice(0, 8)}`,
    status: "awaiting_payment",
    customerName: body.customerName || "Walk-in customer",
    items: body.items || [],
    currency: "IDR",
    total: total(body.items || []),
    createdAt: new Date().toISOString()
  };

  res.status(201).json({ transaction });
}
