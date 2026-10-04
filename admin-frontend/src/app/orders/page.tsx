"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { Order } from "@/lib/types";

const STATUSES = ["PENDING", "PAID", "SHIPPED", "DELIVERED", "CANCELLED"];

export default function OrdersPage() {
  const { token } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");

  async function load() {
    if (!token) return;
    setOrders(await api.orders(token));
  }

  useEffect(() => {
    load().catch((err) => setError(err instanceof Error ? err.message : "Failed to load orders"));
  }, [token]);

  async function updateStatus(id: number, status: string) {
    if (!token) return;
    await api.updateOrderStatus(token, id, status);
    await load();
  }

  return (
    <div>
      <h1 className="va-title">Orders</h1>
      <p className="va-sub">{orders.length ? `${orders.length} orders` : "No orders yet"}</p>
      {error ? <p className="va-error">{error}</p> : null}
      <div className="va-list">
        {orders.map((order) => (
          <article key={order.id} className="va-item" style={{ alignItems: "flex-start", display: "block" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12 }}>
              <div>
                <p style={{ margin: 0, fontWeight: 700 }}>
                  #{order.id} · {order.customerEmail}
                </p>
                <p className="va-muted" style={{ margin: "4px 0 0", fontSize: 13 }}>
                  {new Date(order.createdAt).toLocaleString()} · ${Number(order.totalAmount).toFixed(2)}
                </p>
              </div>
              <select className="va-select" style={{ width: 180 }} value={order.status} onChange={(e) => updateStatus(order.id, e.target.value)}>
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            <ul className="va-muted" style={{ margin: "12px 0 0", paddingLeft: 18, fontSize: 14 }}>
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.quantity}× {item.productName} ({item.size}/{item.color})
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
