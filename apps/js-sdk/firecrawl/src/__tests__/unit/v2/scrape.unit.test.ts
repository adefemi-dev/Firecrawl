import { describe, expect, test } from "@jest/globals";
import { FirecrawlClient } from "../../../v2/client";
import { HttpClient } from "../../../v2/utils/httpClient";

const apiUrl = "https://api.firecrawl.dev";

function authorizationHeader(apiKey: string): unknown {
  const http = new HttpClient({ apiKey, apiUrl });
  return (http as any).instance.defaults.headers.Authorization;
}

describe("v2 client without an API key", () => {
  test("can be created, for the keyless free tier", () => {
    expect(() => new FirecrawlClient({ apiKey: "", apiUrl })).not.toThrow();
  });

  test("sends an Authorization header only when there is a key", () => {
    expect(authorizationHeader("")).toBeUndefined();
    expect(authorizationHeader("fc-test")).toBe("Bearer fc-test");
  });
});
