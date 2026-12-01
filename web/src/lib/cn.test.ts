import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("łączy klasy i pomija wartości fałszywe", () => {
    expect(cn("a", false && "b", undefined, "c")).toBe("a c");
  });
  it("późniejsza klasa Tailwinda wygrywa z konfliktującą wcześniejszą", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });
});
