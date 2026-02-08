import { create } from "zustand";
import type { ServingFilter, ServingRequest } from "../types/serving.types";

type ServingState = {
    items: ServingRequest[];
    filter: ServingFilter;

    setSnapshot: (items: ServingRequest[]) => void;
    upsert: (item: ServingRequest) => void;

    claimOptimistic: (id: string, claimedBy: string) => void;
    claimRollback: (id: string) => void;

    completeOptimistic: (id: string) => void;

    setFilter: (patch: Partial<ServingFilter>) => void;
};

export const useServingStore = create<ServingState>((set, get) => ({
    items: [],
    filter: { menuQuery: "", tableNo: undefined },

    setSnapshot: (items) => set({ items }),

    upsert: (item) => {
        const items = get().items.slice();
        const idx = items.findIndex((x) => x.id === item.id);
        if (idx >= 0) items[idx] = item;
        else items.unshift(item);
        set({ items });
    },

    claimOptimistic: (id, claimedBy) => {
        const items = get().items.map((x) =>
            x.id === id
            ? { ...x, status: "SERVING" as const, claimedBy, updatedAt: Date.now() }
            : x
        );
        set({ items });
    },


    claimRollback: (id) => {
        const items = get().items.map((x) =>
            x.id === id
            ? {
                ...x,
                status: "SERVE_REQUESTED" as const,
                claimedBy: undefined,
                updatedAt: Date.now(),
                }
            : x
        );
        set({ items });
    },


    completeOptimistic: (id) => {
        const items = get().items.map((x) =>
            x.id === id ? { ...x, status: "SERVED" as const, updatedAt: Date.now() } : x
        );
        set({ items });
    },


    setFilter: (patch) => set({ filter: { ...get().filter, ...patch } }),
}));
