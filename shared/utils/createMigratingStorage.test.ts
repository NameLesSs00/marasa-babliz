import { afterEach, describe, expect, it, vi } from "vitest";
import { createMigratingStorage } from "./createMigratingStorage";

describe("createMigratingStorage", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("moves a legacy value to the new key and removes the old key", () => {
    const values = new Map([
      ["legacy-key", "saved-state"],
    ]);
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
      removeItem: (key: string) => values.delete(key),
    });

    const storage = createMigratingStorage("legacy-key");

    expect(storage.getItem("new-key")).toBe("saved-state");
    expect(values.get("new-key")).toBe("saved-state");
    expect(values.has("legacy-key")).toBe(false);
  });

  it("keeps the new value and removes a stale legacy key", () => {
    const values = new Map([
      ["new-key", "current-state"],
      ["legacy-key", "old-state"],
    ]);
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
      removeItem: (key: string) => values.delete(key),
    });

    const storage = createMigratingStorage("legacy-key");

    expect(storage.getItem("new-key")).toBe("current-state");
    expect(values.has("legacy-key")).toBe(false);
  });
});
