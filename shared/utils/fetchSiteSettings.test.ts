import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchSiteSettings } from "./fetchSiteSettings";

describe("fetchSiteSettings failures", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("trims setting values and keeps placeholder values hidden", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            data: [
              { key: "company_name", value: " Marsa Bubbles " },
              { key: "phone", value: "#" },
            ],
          }),
          { status: 200 }
        )
      )
    );

    await expect(fetchSiteSettings()).resolves.toEqual({
      company_name: "Marsa Bubbles",
      phone: "",
    });
  });

  it("logs HTTP failures and keeps settings rendering resilient", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("", { status: 503, statusText: "Unavailable" })
      )
    );
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(fetchSiteSettings()).resolves.toEqual({});
    expect(errorSpy).toHaveBeenCalledWith(
      "[site-settings] Request failed with HTTP 503 Unavailable."
    );
  });

  it("logs network failures and keeps settings rendering resilient", async () => {
    const error = new Error("Network unavailable");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(error));
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(fetchSiteSettings()).resolves.toEqual({});
    expect(errorSpy).toHaveBeenCalledWith(
      "[site-settings] Request failed.",
      error
    );
  });

  it("logs invalid response shapes instead of treating them as empty settings", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ data: {} }), { status: 200 })
      )
    );
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(fetchSiteSettings()).resolves.toEqual({});
    expect(errorSpy).toHaveBeenCalledWith(
      "[site-settings] Response did not contain a settings array."
    );
  });
});
