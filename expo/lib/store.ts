import AsyncStorage from "@react-native-async-storage/async-storage";
import { useSyncExternalStore } from "react";

import type { Kind } from "./data";
import { nextOrderNumber, normalizePhone, type OrderInput } from "./orders";

export type Order = OrderInput & {
  id: string;
  number: number;
  providerId: string;
  createdAt: number;
  status: "pending";
};

export type Suggestion = { id: string; craft: string; role: "craftsman" | "citizen"; note: string; createdAt: number };
export type Listing = {
  id: string;
  name: string;
  trade: string;
  area: string;
  summary: string;
  createdAt: number;
};

type Saved = { orders: Order[]; suggestions: Suggestion[]; listings: Listing[] };
type State = Saved & { kind: Kind; drafts: Record<string, OrderInput> };

const KEY = "khalidha.v1";
let state: State = { kind: "craft", orders: [], suggestions: [], listings: [], drafts: {} };
const listeners = new Set<() => void>();

function set(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
  const saved: Saved = { orders: state.orders, suggestions: state.suggestions, listings: state.listings };
  AsyncStorage.setItem(KEY, JSON.stringify(saved)).catch(() => {});
}

AsyncStorage.getItem(KEY)
  .then((raw) => {
    if (!raw) return;
    const saved = JSON.parse(raw) as Partial<Saved>;
    state = {
      ...state,
      orders: saved.orders ?? [],
      suggestions: saved.suggestions ?? [],
      listings: saved.listings ?? [],
    };
    listeners.forEach((l) => l());
  })
  .catch(() => {});

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useStore<T>(select: (s: State) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => select(state),
    () => select(state),
  );
}

const newId = () => `${Date.now().toString(36)}${Math.round(Math.random() * 1e6).toString(36)}`;

export const actions = {
  setKind(kind: Kind) {
    if (state.kind !== kind) set({ kind });
  },
  saveDraft(providerId: string, draft: OrderInput) {
    set({ drafts: { ...state.drafts, [providerId]: draft } });
  },
  createOrder(providerId: string, input: OrderInput): Order {
    const order: Order = {
      id: newId(),
      number: nextOrderNumber(state.orders),
      providerId,
      description: input.description.trim(),
      address: input.address.trim(),
      area: input.area.trim(),
      phone: normalizePhone(input.phone),
      createdAt: Date.now(),
      status: "pending",
    };
    const drafts = { ...state.drafts };
    delete drafts[providerId];
    set({ orders: [order, ...state.orders], drafts });
    return order;
  },
  removeOrder(id: string) {
    set({ orders: state.orders.filter((o) => o.id !== id) });
  },
  restoreOrder(order: Order) {
    if (state.orders.some((o) => o.id === order.id)) return;
    set({ orders: [...state.orders, order].sort((a, b) => b.number - a.number) });
  },
  addSuggestion(input: Omit<Suggestion, "id" | "createdAt">) {
    set({ suggestions: [{ ...input, id: newId(), createdAt: Date.now() }, ...state.suggestions] });
  },
  addListing(input: Omit<Listing, "id" | "createdAt">) {
    set({ listings: [{ ...input, id: newId(), createdAt: Date.now() }, ...state.listings] });
  },
};
