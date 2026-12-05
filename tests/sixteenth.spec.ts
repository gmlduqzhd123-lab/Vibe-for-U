import { expect, test } from "@playwright/test";
import type { Page as P } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { problems } from "./support";
import { LOCAL, playFlow } from "../playwright.config";
// 처음 온 아이의 길: 저장된 것이 아무것도 없는 기기에서 시작한다.
test.use({ storageState: { cookies: [], origins: [] } });
const axe = async (page: P, sel: string) =>
  expect(
    (
      await new AxeBuilder({ page })
        .include(sel)
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
// 한 화면에 보이는 누를 것의 수(숨긴 파일 입력은 뺀다)와 글자를 넣는 칸의 수
const count = (page: P) =>
  page.evaluate(() => {
    const seen = (e: Element) => {
      const r = e.getBoundingClientRect();
      return (
        r.width > 1 &&
        r.height > 1 &&
        r.bottom > 0 &&
        r.right > 0 &&
        getComputedStyle(e).visibility !== "hidden" &&
        (e as HTMLInputElement).type !== "file"
      );
    };
    const all = [
      ...document.querySelectorAll("button,a[href],input,select,textarea"),
    ].filter(seen);
    return {
      controls: all.length,
      typing: all.filter((e) => /^(INPUT|TEXTAREA)$/.test(e.tagName)).length,
      words: (document.querySelector(".adventure") as HTMLElement).innerText
        .trim()
        .split(/\s+/).length,
    };
  });
const say = (page: P) => page.locator(".adventure").getByRole("status");

for (const size of [
  { width: 1280, height: 800 },
  { width: 390, height: 780 },
])
  test(`첫 모험: 처음 온 아이는 메뉴 없이 일곱 화면으로 버그를 찾고 고친다 (${size.width})`, async ({
    page,
  }) => {
    await page.setViewportSize(size);
    await page.goto("");
    // 첫 화면 대신 첫 모험이 열리고, 앱 메뉴는 보이지 않는다.
    await expect(page).toHaveURL(/#\/hello$/);
    await expect(say(page)).toContainText("나는 뚝딱이예요");
    await expect(page.locator("header.topbar")).toBeHidden();
    const seen: Awaited<ReturnType<typeof count>>[] = [];
    const check = async () => {
      seen.push(await count(page));
      expect(await problems(page)).toEqual([]);
    };
    await check();
    await axe(page, ".adventure");
    await page.getByRole("button", { name: "좋아요! →" }).click();
    await check();
    // 틀린 답을 눌러도 막히지 않는다.
    await page.getByRole("button", { name: "리모컨" }).click();
    await expect(say(page)).toContainText("다른 것도 눌러 봐요");
    const right = page.getByRole("button", { name: "햇빛과 물" });
    await right.click();
    await expect(page.getByTestId("hello-score")).toHaveText("1점");
    await check();
    await right.click();
    await expect(say(page)).toContainText("뭐가 이상한 걸까요?");
    await check();
    await axe(page, ".adventure");
    // 모르겠다고 해도 같이 찾아 주고 넘어간다.
    await page.getByRole("button", { name: "잘 모르겠어요." }).click();
    await expect(say(page)).toContainText("같이 찾아봐요.");
    await check();
    // 지금 규칙을 고르면 다른 쪽을 권한다.
    await page.getByRole("button", { name: "누를 때마다 1점" }).click();
    await expect(
      page.getByRole("button", { name: "누를 때마다 1점" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "한 문제에 한 번만 1점" }).click();
    await expect(say(page)).toContainText("정답을 두 번 눌러서 확인해 줘요");
    await check();
    await right.click();
    await right.click();
    await expect(say(page)).toContainText("1점에서 멈췄어요!");
    await expect(page.getByText("첫 모험 스티커")).toBeVisible();
    await check();
    await axe(page, ".adventure");
    // 약속한 기준: 글자를 넣는 칸이 없고, 한 화면에 누를 것은 건너뛰기를 빼고 세 개까지다.
    expect(seen).toHaveLength(7);
    for (const s of seen) {
      expect(s.typing).toBe(0);
      expect(s.controls).toBeLessThanOrEqual(4);
      expect(s.words).toBeLessThanOrEqual(26);
    }
    // 다음 모험을 고르면 그 미션의 모험이 바로 시작된다.
    await page.getByRole("button", { name: "타이머 만들기" }).click();
    await expect(page).toHaveURL(/#\/play\/[^/]+$/);
    // 한 번 끝낸 첫 모험은 다시 저절로 열리지 않는다.
    await page.goto("#/home");
    await page.reload();
    await expect(page).toHaveURL(/#\/home$/);
  });

test("첫 모험은 건너뛸 수 있고, 첫 화면에서 다시 할 수 있다", async ({
  page,
}) => {
  await page.goto("");
  await expect(page).toHaveURL(/#\/hello$/);
  await page.getByRole("button", { name: "건너뛰기" }).click();
  await expect(page).toHaveURL(/#\/home$/);
  await page.reload();
  await expect(page).toHaveURL(/#\/home$/);
  await page.getByRole("link", { name: "첫 모험 다시 하기" }).click();
  await expect(page).toHaveURL(/#\/hello$/);
  await expect(say(page)).toContainText("나는 뚝딱이예요");
});

test.describe("미션 모험", () => {
  test.use({
    storageState: async ({ baseURL }, use) => use(playFlow(baseURL ?? LOCAL)),
  });
  const begin = async (page: P, id: string) => {
    await page.goto(`#/mission/${id}`);
    await page
      .getByRole("button", { name: "이 미션 시작하기", exact: true })
      .click();
    await expect(page).toHaveURL(/#\/play\/[^/]+$/);
    return page.url().split("/play/")[1];
  };
  const cards = (page: P) => page.locator(".adventure-cards button");

  test("버그 찾기 미션을 글쓰기 없이 고르기만으로 끝내고 기록이 남는다", async ({
    page,
  }) => {
    const id = await begin(page, "quiz-3");
    await expect(page.locator("header.topbar")).toBeHidden();
    await page.getByRole("button", { name: "시작! →" }).click();
    // 예상하기
    await cards(page).first().click();
    // 눌러 보기: 누르기 전에는 넘어갈 수 없다.
    const next = page.locator(".adventure-next");
    await expect(next).toBeDisabled();
    const answer = page
      .locator(".adventure-app")
      .getByRole("button", { name: /햇빛과 물/ });
    await answer.click();
    await answer.click();
    await expect(next).toBeEnabled();
    await next.click();
    await page.getByRole("button", { name: "예상과 달랐어요" }).click();
    // 고치기: 설정 화면 대신 카드 두 장
    await expect(say(page)).toContainText("어느 쪽으로 고칠까요?");
    expect((await count(page)).typing).toBe(0);
    await axe(page, ".adventure");
    expect(await problems(page)).toEqual([]);
    await page.getByRole("button", { name: "누를 때마다 점수 올리기" }).click();
    await expect(say(page)).toContainText("그건 지금 규칙이에요");
    await expect(next).toBeDisabled();
    await page
      .getByRole("button", { name: "한 문제에 한 번만 점수 올리기" })
      .click();
    await expect(say(page)).toContainText("고쳐졌어요!");
    await next.click();
    // 다시 확인
    await answer.click();
    await answer.click();
    await page.getByRole("button", { name: "기대한 대로 움직였어요" }).click();
    await cards(page).first().click();
    await cards(page).first().click();
    await page.getByRole("button", { name: "혼자서 했어요." }).click();
    await expect(say(page)).toContainText("스티커를 받았어요");
    await axe(page, ".adventure");
    expect(await problems(page)).toEqual([]);
    // 스티커 판에 붙고, 공작소에서 보면 3·4·5단계 기록이 채워져 있다.
    await page.getByRole("button", { name: "지도 보기" }).click();
    await expect(page).toHaveURL(/#\/missions$/);
    await page.goto(`#/work/${id}/3`);
    const nav = page.getByRole("navigation", { name: "학습 단계" });
    await expect(nav.locator(".done, [data-done=true]")).not.toHaveCount(0);
    // 끝낸 모험을 다시 열면 마지막 화면이 나온다.
    await page.goto(`#/play/${id}`);
    await expect(say(page)).toContainText("스티커를 받았어요");
  });

  test("버그가 없는 미션은 설정을 바꾸고 끝내며, 언제든 공작소로 건너갈 수 있다", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 780 });
    const id = await begin(page, "timer-1");
    await page.getByRole("button", { name: "시작! →" }).click();
    await cards(page).first().click();
    await page.locator(".adventure-app button:not([disabled])").first().click();
    const next = page.locator(".adventure-next");
    await expect(next).toBeEnabled();
    expect(await problems(page)).toEqual([]);
    await next.click();
    await page.getByRole("button", { name: "예상대로였어요" }).click();
    // 고치기 화면에 설정이 그대로 나온다.
    await expect(page.locator(".adventure-settings")).toBeVisible();
    await axe(page, ".adventure");
    expect(await problems(page)).toEqual([]);
    await page.getByRole("button", { name: "← 앞으로" }).click();
    await expect(
      page.getByRole("button", { name: "예상대로였어요" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "공작소에서 하기" }).click();
    await expect(page).toHaveURL(new RegExp(`/work/${id}/2$`));
    await expect(page.locator("header.topbar")).toBeVisible();
  });

  test("영어 화면에서도 모험의 말과 카드가 영어로 나온다", async ({ page }) => {
    await page.goto("#/mission/quiz-3");
    await page.getByLabel("언어 · Language").selectOption("en");
    await page
      .getByRole("button", { name: "Start this mission", exact: true })
      .click();
    await page.getByRole("button", { name: "Start! →" }).click();
    await expect(
      page.getByRole("group", { name: "Pick a guess" }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Do it in the workshop" }),
    ).toBeVisible();
  });
});
