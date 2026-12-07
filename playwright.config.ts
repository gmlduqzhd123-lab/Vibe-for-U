import { defineConfig } from "@playwright/test";
// 기본은 Windows Edge. CI·다른 환경은 PW_BROWSER=chromium|webkit, PW_EXECUTABLE=실행 파일 경로로 바꾼다.
const browser = process.env.PW_BROWSER ?? "msedge";
const engine =
  browser === "webkit"
    ? { browserName: "webkit" as const }
    : browser === "chromium"
      ? {
          browserName: "chromium" as const,
          launchOptions: process.env.PW_EXECUTABLE
            ? { executablePath: process.env.PW_EXECUTABLE }
            : {},
        }
      : { channel: "msedge" };
// 기존 시나리오는 활동지 순서(1→5단계)를 기준으로 쓰였다. 기본으로 그 순서를 골라 둔 상태에서 시작하고,
// 먼저 눌러 보는 흐름(어린이 모드의 기본)은 그 흐름을 다루는 시나리오가 이 설정을 비우고 확인한다.
export const classicFlow = (baseURL: string) => ({
  cookies: [],
  origins: [
    {
      origin: new URL(baseURL).origin,
      localStorage: [
        { name: "ttukttak-vibe:flow", value: '"plan"' },
        // 첫 모험은 이미 한 것으로 둔다(처음 온 아이의 길은 그 시나리오가 따로 다룬다).
        { name: "ttukttak-vibe:hello", value: '"done"' },
      ],
    },
  ],
});
// 먼저 눌러 보는 흐름(어린이 모드의 기본)을 다루는 시나리오: 흐름은 기본 그대로 두고 첫 모험만 한 것으로 둔다.
export const playFlow = (baseURL: string) => {
  const state = classicFlow(baseURL);
  return {
    ...state,
    origins: state.origins.map((o) => ({
      ...o,
      localStorage: o.localStorage.filter((x) => x.name.endsWith(":hello")),
    })),
  };
};
export const LOCAL = "http://127.0.0.1:4173/pages-check/";
// 검사할 주소. PW_BASE로 다른 주소(예: http://localhost:4173/pages-check/)를 주면 같은 빌드를 다른 출처로 검사한다.
// 저장 상태가 주소에 묶여 있어, 공개 사이트에서만 드러나던 실수를 PR 단계에서 잡으려는 것이다.
const BASE = process.env.PW_BASE ?? LOCAL;
export default defineConfig({
  testDir: "./tests",
  testMatch: ["*.spec.ts"],
  fullyParallel: false,
  workers: 1,
  timeout: 30000,
  expect: { timeout: 5000 },
  use: {
    baseURL: BASE,
    storageState: classicFlow(BASE),
    ...engine,
    headless: true,
    viewport: { width: 1440, height: 1000 },
    trace: "retain-on-failure",
  },
  reporter: [["list"], ["html", { open: "never" }]],
  webServer: {
    command: "node scripts/serve.mjs",
    url: "http://127.0.0.1:4173/pages-check/",
    reuseExistingServer: true,
    timeout: 10000,
  },
});
