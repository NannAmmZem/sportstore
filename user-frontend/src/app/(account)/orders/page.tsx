"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import type { Order } from "@/lib/types";
import { Page } from "@/components/layout/Page";

export default function OrdersPage() {
  const { token, ready } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ready) return;
    if (!token) {
      router.push("/login");
      return;
    }
    api
      .myOrders(token)
      .then(setOrders)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load orders"));
  }, [token, ready, router]);

  if (!ready) {
    return (
      <Page>
        <p className="text-neutral-500">Loading...</p>
      </Page>
    );
  }

  return (
    <Page>
      <h1 className="font-display text-4xl font-extrabold uppercase">Your orders</h1>
      {error && <p className="mt-4 text-red-600">{error}</p>}
      {orders.length === 0 ? (
        <p className="mt-8 border border-neutral-200 p-8 text-neutral-600">No orders yet.</p>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="border border-neutral-200 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold uppercase">Order #{order.id}</p>
                <p className="text-xs font-bold uppercase tracking-wide">{order.status}</p>
              </div>
              <p className="mt-2 text-sm text-neutral-500">
                {new Date(order.createdAt).toLocaleString()} · ${Number(order.totalAmount).toFixed(2)}
              </p>
              <ul className="mt-4 space-y-1 text-sm">
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.quantity}× {item.productName} ({item.size}/{item.color})
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </Page>
  );
}
