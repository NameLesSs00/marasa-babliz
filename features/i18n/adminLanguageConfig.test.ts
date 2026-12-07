import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import LanguageToggleButton from "@/components/adminComp/Common/LanguageToggleButton";
import {
  filterEnabledAdminLanguages,
  isAdminLanguageEnabled,
} from "./adminLanguageConfig";

describe("admin language visibility", () => {
  it("only exposes enabled languages, regardless of code casing", () => {
    const languages = [
      { code: "EN", label: "English" },
      { code: "FR", label: "French" },
      { code: "ru", label: "Russian" },
    ];

    expect(filterEnabledAdminLanguages(languages)).toEqual([
      { code: "EN", label: "English" },
    ]);
  });

  it("does not enable unknown languages", () => {
    expect(isAdminLanguageEnabled("de")).toBe(false);
  });

  it("does not render the language toggle in English-only mode", () => {
    const markup = renderToStaticMarkup(
      createElement(LanguageToggleButton, {
        isExpanded: false,
        onToggle: () => undefined,
      })
    );

    expect(markup).toBe("");
  });
});
