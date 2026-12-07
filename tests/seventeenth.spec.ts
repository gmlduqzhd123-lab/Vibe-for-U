import { expect, test } from "@playwright/test";
import type { Page as P } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { problems } from "./support";
import { LOCAL, playFlow } from "../playwright.config";
// 모험 모드 보완: 한 가지 바꾸기 카드, 카드로 고치는 미션, 반응하는 길잡이, 바로 이어지는 다음 모험.
test.use({
  storageState: async ({ baseURL }, use) => use(playFlow(baseURL ?? LOCAL)),
});
const axe = async (page: P, sel: string) =>
  expect(
    (
      await new AxeBuilder({ page })
        .include(sel)
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
const say = (page: P) => page.locator(".adventure").getByRole("status");
const cards = (page: P) => page.locator(".adventure-cards button");
const next = (page: P) => page.locator(".adventure-next");
const begin = async (page: P, id: string) => {
  await page.goto(`#/mission/${id}`);
  await page
    .getByRole("button", { name: "이 미션 시작하기", exact: true })
    .click();
  await expect(page).toHaveURL(/#\/play\/[^/]+$/);
};
// 앱을 눌러 본다: 다음으로 갈 수 있을 때까지(또는 확인 카드가 나올 때까지) 앱 안의 버튼을 차례로 누른다.
const pressApp = async (page: P) => {
  const buttons = page.locator(".adventure-app button:not([disabled])");
  for (let i = 0; i < 14; i++) {
    const n = await buttons.count();
    if (!n) break;
    await buttons
      .nth(i % n)
      .click({ timeout: 2000 })
      .catch(() => undefined);
    await page.waitForTimeout(60);
    if (
      (await page.locator(".adventure-next:not([disabled])").count()) ||
      (await page.locator(".adventure-after button").count())
    )
      break;
  }
};
// 미션 소개 → 예상 → 눌러 보기 → 비교까지 가서 ‘고쳐 보기’ 화면에 선다.
const toFix = async (page: P) => {
  await page.getByRole("button", { name: "시작! →" }).click();
  await cards(page).first().click();
  await pressApp(page);
  await next(page).click();
  await page.getByRole("button", { name: "예상과 달랐어요" }).click();
};
// 다시 확인부터 스티커까지
const finish = async (page: P) => {
  await next(page).click();
  await pressApp(page);
  const ok = page.getByRole("button", { name: "기대한 대로 움직였어요" });
  // 확인 카드는 앱 아래에 나오지만 화면 안으로 들어온다.
  await expect(ok).toBeInViewport();
  await ok.click();
};

test("버그가 없는 미션: 설정 화면 대신 ‘한 가지 바꾸기’ 카드로 바꾸고, 길잡이가 고른 것에 답한다", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 780 });
  await begin(page, "timer-1");
  // 소개는 아이 말투의 한 줄이고 미션 이름이 함께 보인다.
  await expect(say(page)).toHaveText("시작을 누르면 시간이 줄어들어요.");
  await expect(page.locator(".adventure-kind")).toContainText(
    "시간이 줄어들기 시작해요",
  );
  // 읽기 어려운 아이는 길잡이의 말을 들을 수 있다.
  await expect(
    page.locator(".adventure").getByRole("button", { name: "읽어 주기" }),
  ).toBeVisible();
  await toFix(page);
  await expect(say(page)).toContainText("한 가지를 바꿔 볼까요?");
  await expect(page.locator(".adventure-settings")).toHaveCount(0);
  await expect(cards(page)).toHaveText([
    "시간을 10초로 바꾸기",
    "시간을 5초로 바꾸기",
  ]);
  // 글자를 넣는 칸이 없고, 고르기 전에는 넘어갈 수 없다.
  await expect(
    page.locator(".adventure input, .adventure textarea"),
  ).toHaveCount(0);
  await expect(next(page)).toBeDisabled();
  await axe(page, ".adventure");
  expect(await problems(page)).toEqual([]);
  await cards(page).first().click();
  await expect(say(page)).toContainText("바꿨어요!");
  await expect(cards(page).first()).toHaveAttribute("aria-pressed", "true");
  await expect(next(page)).toBeEnabled();
  // 다음 버튼은 언제나 화면 아래에 보인다.
  await expect(next(page)).toBeInViewport();
  await finish(page);
  // 바꾼 설정이 앱에 들어갔다(10초에서 시작).
  const reason = page.getByRole("button", {
    name: "어떻게 달라지는지 궁금해서 바꿨어요.",
  });
  await reason.click();
  await expect(say(page)).toContainText("궁금한 건 해 보는 게 최고예요!");
  await cards(page).first().click();
  await expect(say(page)).toContainText("누가 도와줬나요?");
  await page.getByRole("button", { name: "친구가 도와줬어요." }).click();
  await expect(say(page)).toContainText("도와준 친구에게 고맙다고 해요.");
  await expect(say(page)).toContainText("스티커를 받았어요!");
  expect(await problems(page)).toEqual([]);
  // 다음 모험은 소개 화면을 거치지 않고 바로 시작된다.
  const first = page.url();
  await page
    .getByRole("button", { name: "다음 모험: 잠깐 멈췄다가 이어 가요" })
    .click();
  await expect(page).toHaveURL(/#\/play\/[^/]+$/);
  expect(page.url()).not.toBe(first);
  await expect(say(page)).toHaveText("멈췄다가 다시 이어 갈 수 있어요.");
  // 끝낸 미션은 지도에서도 끝낸 것으로 보인다.
  await page.goto("#/missions");
  await expect(
    page.getByRole("button", { name: /타이머 1 · .* · 다섯 단계 기록 완료/ }),
  ).toBeVisible();
});

test("‘설정을 열어 더 바꾸기’를 누르면 설정 화면이 그대로 나온다", async ({
  page,
}) => {
  await begin(page, "quiz-2");
  await toFix(page);
  await expect(cards(page)).toHaveText([
    "문제당 점수를 2점으로 바꾸기",
    "문제당 점수를 3점으로 바꾸기",
  ]);
  await page.getByRole("button", { name: "설정을 열어 더 바꾸기" }).click();
  await expect(page.locator(".adventure-settings")).toBeVisible();
  await expect(say(page)).toContainText("문제당 점수를 2로 바꾸고");
  await expect(next(page)).toBeEnabled();
  await axe(page, ".adventure");
});

for (const [id, picks, done] of [
  ["story-3", ["한 길은 「햇살 정원」으로 가기"], "고쳐졌어요!"],
  [
    "pattern-4",
    ["「위 1칸」 명령 더하기", "「위 1칸」 명령 더하기"],
    "고쳐졌어요!",
  ],
  ["pattern-5", ["막히면 오른쪽으로 돌아서 계속 가기"], "고쳐졌어요!"],
] as const)
  test(`설정을 직접 고쳐야 했던 미션도 카드로 고친다: ${id}`, async ({
    page,
  }) => {
    await begin(page, id);
    await toFix(page);
    await expect(say(page)).toContainText("어느 쪽으로 고칠까요?");
    await expect(page.locator(".adventure-settings")).toHaveCount(0);
    for (const pick of picks) {
      await expect(next(page)).toBeDisabled();
      await page.getByRole("button", { name: pick }).click();
    }
    await expect(say(page)).toContainText(done);
    await finish(page);
    await expect(say(page)).toContainText("왜 그렇게 고쳤나요?");
    expect(await problems(page)).toEqual([]);
  });

test.describe("처음 온 아이", () => {
  test.use({ storageState: { cookies: [], origins: [] } });
  test("첫 모험의 첫 화면에서 언어를 바꿀 수 있다", async ({ page }) => {
    await page.goto("");
    await expect(page).toHaveURL(/#\/hello$/);
    await page.getByRole("button", { name: "English" }).click();
    await expect(say(page)).toContainText("Hi! I'm Ttukttak.");
    await expect(
      page.locator(".adventure").getByRole("button", { name: "Read aloud" }),
    ).toBeVisible();
    await axe(page, ".adventure");
    await page.getByRole("button", { name: "한국어" }).click();
    await expect(say(page)).toContainText("나는 뚝딱이예요");
  });
});
