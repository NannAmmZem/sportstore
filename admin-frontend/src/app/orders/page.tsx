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
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Orders</h1>
      {error && <p className="text-red-400">{error}</p>}
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="rounded-xl border border-admin-line bg-admin-bg p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">
                  #{order.id} · {order.customerEmail}
                </p>
                <p className="text-sm text-admin-mute">
                  {new Date(order.createdAt).toLocaleString()} · ${Number(order.totalAmount).toFixed(2)}
                </p>
              </div>
              <select
                className="rounded-lg border border-admin-line bg-admin-panel px-3 py-2 text-sm"
                value={order.status}
                onChange={(e) => updateStatus(order.id, e.target.value)}
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            <ul className="mt-3 space-y-1 text-sm text-admin-mute">
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.quantity}× {item.productName} ({item.size}/{item.color})
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
