// Hasło do podglądu Storybooka: bez zmiennej blokada, zła forma lub zły tekst to 401, poprawne hasło przepuszcza.
import { afterEach, describe, expect, it, vi } from "vitest";
import middleware from "../middleware.ts";

const request = (authorization) =>
  new Request("https://podglad.example/", { headers: authorization ? { authorization } : {} });
// Przeglądarki kodują dane logowania jako UTF-8 (nie Latin-1).
const basic = (user, pass) => `Basic ${btoa(String.fromCharCode(...new TextEncoder().encode(`${user}:${pass}`)))}`;

afterEach(() => vi.unstubAllEnvs());

describe("middleware podglądu", () => {
  it("bez PREVIEW_PASSWORD blokuje wszystko (503), także z hasłem", async () => {
    vi.stubEnv("PREVIEW_PASSWORD", "");
    expect((await middleware(request())).status).toBe(503);
    expect((await middleware(request(basic("a", "cokolwiek")))).status).toBe(503);
  });

  describe("z ustawionym hasłem", () => {
    const withPassword = () => vi.stubEnv("PREVIEW_PASSWORD", "sekret-1234");

    it("brak nagłówka to 401 z prośbą o dane (WWW-Authenticate)", async () => {
      withPassword();
      const res = await middleware(request());
      expect(res.status).toBe(401);
      expect(res.headers.get("www-authenticate")).toMatch(/^Basic /);
    });

    it("złe hasło to 401", async () => {
      withPassword();
      expect((await middleware(request(basic("x", "zle")))).status).toBe(401);
    });

    it("hasło będące prefiksem poprawnego to 401", async () => {
      withPassword();
      expect((await middleware(request(basic("x", "sekret")))).status).toBe(401);
    });

    it("uszkodzony nagłówek i inny schemat to 401, bez wyjątku", async () => {
      withPassword();
      expect((await middleware(request("Basic ***nie-base64***"))).status).toBe(401);
      expect((await middleware(request("Bearer sekret-1234"))).status).toBe(401);
    });

    it("poprawne hasło przepuszcza i ustawia noindex oraz brak cache", async () => {
      withPassword();
      const res = await middleware(request(basic("dowolny", "sekret-1234")));
      expect(res.status).not.toBe(401);
      expect(res.status).not.toBe(503);
      expect(res.headers.get("x-middleware-next")).toBe("1");
      expect(res.headers.get("x-robots-tag")).toContain("noindex");
      expect(res.headers.get("cache-control")).toContain("no-store");
    });

    it("hasło z polskimi znakami działa (UTF-8)", async () => {
      vi.stubEnv("PREVIEW_PASSWORD", "zażółć-gęślą-12");
      expect((await middleware(request(basic("u", "zażółć-gęślą-12")))).status).not.toBe(401);
      expect((await middleware(request(basic("u", "zazolc-gesla-12")))).status).toBe(401);
    });

    it("spacja lub nowa linia na końcu zmiennej nie blokuje logowania", async () => {
      vi.stubEnv("PREVIEW_PASSWORD", "sekret-1234\n");
      expect((await middleware(request(basic("u", "sekret-1234")))).status).not.toBe(401);
    });

    it("dane bez dwukropka to 401", async () => {
      withPassword();
      expect((await middleware(request(`Basic ${btoa("sekret-1234")}`))).status).toBe(401);
    });

    it("hasło z dwukropkiem w środku działa", async () => {
      vi.stubEnv("PREVIEW_PASSWORD", "ab:cd");
      expect((await middleware(request(basic("u", "ab:cd")))).status).not.toBe(401);
    });
  });
});
