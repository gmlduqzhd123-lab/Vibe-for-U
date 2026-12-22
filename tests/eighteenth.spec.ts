import { expect, test } from "@playwright/test";
import type { Page as P } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { problems } from "./support";
import { LOCAL, playFlow } from "../playwright.config";
// 열여덟 번째 묶음: 공용 기기에서 다음 사용자 보호, 연속 클릭, 작품 선반 찾기·복사본, 돌아왔을 때 찾던 조건 유지.
const start = async (page: P, id = "quiz-1") => {
  await page.goto(`#/mission/${id}`);
  await page
    .getByRole("button", { name: "이 미션 시작하기", exact: true })
    .click();
  await expect(page).toHaveURL(/#\/(work|play)\/[^/]+/);
  return page.url().match(/#\/(?:work|play)\/([^/]+)/)![1];
};
// 가상 작품을 기기 저장소에 바로 넣는다(화면으로 수십 개를 만들면 너무 오래 걸린다).
const seed = async (page: P, id: string, n: number) => {
  await page.evaluate(
    async ({ id, n }) => {
      const db = await new Promise<IDBDatabase>((res, rej) => {
        const r = indexedDB.open("ttukttak-vibe:works-v1", 1);
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
      const base = await new Promise<Record<string, unknown>>((res) => {
        const r = db.transaction("works").objectStore("works").get(id);
        r.onsuccess = () => res(r.result);
      });
      const tx = db.transaction("works", "readwrite");
      for (let i = 1; i <= n; i++) {
        const w = structuredClone(base) as {
          id: string;
          updatedAt: string;
          draft: { title: string };
        };
        w.id = `seed-${i}`;
        w.draft.title = `가상 작품 ${i}`;
        w.updatedAt = new Date(Date.now() - i * 60000).toISOString();
        tx.objectStore("works").put(w);
      }
      await new Promise((res) => (tx.oncomplete = res));
      db.close();
    },
    { id, n },
  );
  await page.reload();
};
const nextUser = async (page: P) => {
  await page.goto("#/library");
  await page.getByRole("button", { name: "다음 사용자 시작" }).click();
  await page
    .locator("dialog[open]")
    .getByRole("button", { name: "다음 사용자로 시작" })
    .click();
};
test("다음 사용자를 시작하면 뒤로 가기·주소·새로 고침으로도 이전 작품이 열리지 않는다", async ({
  page,
}) => {
  const id = await start(page);
  // 글을 쓰자마자(자동 저장을 기다리지 않고) 기기를 가로로 돌리고 다음 사용자를 시작한다.
  await page.setViewportSize({ width: 768, height: 1024 });
  const goal = page.locator("main textarea").first();
  await goal.fill("넘기기 직전에 쓴 글");
  await page.setViewportSize({ width: 1024, height: 768 });
  await expect(goal).toHaveValue("넘기기 직전에 쓴 글");
  expect(await problems(page)).toEqual([]);
  await nextUser(page);
  await expect(page).toHaveURL(/#\/home$/);
  // 뒤로 두 번: 작품 선반 → 이전 사용자의 작품 주소
  await page.goBack();
  await page.goBack();
  await expect(page).toHaveURL(new RegExp(`#/work/${id}`));
  const folded = page.getByRole("heading", {
    name: "이전 사용자의 작품이에요",
  });
  await expect(folded).toBeVisible();
  await expect(page.locator("main textarea")).toHaveCount(0);
  // 새로 고침해도, 포트폴리오 주소로 바로 가도 열리지 않는다.
  await page.reload();
  await expect(folded).toBeVisible();
  await page.goto(`#/portfolio/${id}`);
  await expect(folded).toBeVisible();
  // 이어서 만들기 연결도 이전 작품으로 되살아나지 않는다.
  expect(
    await page.evaluate(() => localStorage.getItem("ttukttak-vibe:last")),
  ).toBe('""');
  expect(await problems(page)).toEqual([]);
  // 내 작품이 맞으면 작품 선반에서 명시적으로 열 수 있다(기존 동작 유지).
  await page.getByRole("button", { name: "작품 선반으로" }).click();
  await page
    .getByRole("button", { name: "공용 기기 기록을 명시적으로 열기" })
    .click();
  await expect(page.locator(".work-card")).toHaveCount(1);
  // 넘기기 직전에 쓴 글도 잃지 않았다.
  await page.goto(`#/work/${id}/0`);
  await expect(page.locator("main textarea").first()).toHaveValue(
    "넘기기 직전에 쓴 글",
  );
});
test("단추를 잇달아 눌러도 작품과 버전은 하나씩만 생긴다", async ({ page }) => {
  await page.goto("#/mission/quiz-1");
  await page
    .getByRole("button", { name: "이 미션 시작하기", exact: true })
    .evaluate((el: HTMLElement) => {
      el.click();
      el.click();
      el.click();
    });
  await expect(page).toHaveURL(/#\/work\/[^/]+/);
  const id = page.url().match(/#\/work\/([^/]+)/)![1];
  await page.goto("#/library");
  await expect(page.locator(".work-card")).toHaveCount(1);
  await expect(page.locator(".work-card")).toContainText("버전 1개");
  // 마지막 단계의 저장 단추를 세 번 잇달아 누른다.
  await page.goto(`#/work/${id}/4`);
  await page
    .getByRole("button", { name: "이 과정 버전으로 저장" })
    .evaluate((el: HTMLElement) => {
      el.click();
      el.click();
      el.click();
    });
  await page.goto("#/library");
  await expect(page.locator(".work-card")).toContainText("버전 2개");
});
test("작품 선반: 작품이 많으면 찾기·종류·정렬이 나오고, 나눠 보여 주며, 돌아와도 조건이 남는다", async ({
  page,
}) => {
  const id = await start(page);
  await page.goto("#/library");
  // 작품이 적을 때는 찾기 도구를 보여 주지 않는다(아이 화면을 단순하게).
  await expect(page.locator(".work-card")).toHaveCount(1);
  await expect(page.getByLabel("작품 찾기")).toHaveCount(0);
  await seed(page, id, 59);
  await expect(page.locator(".work-card")).toHaveCount(24);
  await expect(
    page.getByRole("status").filter({ hasText: "찾았어요" }),
  ).toHaveText("작품 60개 가운데 60개를 찾았어요.");
  await page.getByRole("button", { name: "작품 24개 더 보기" }).click();
  await expect(page.locator(".work-card")).toHaveCount(48);
  await page.getByRole("button", { name: "작품 12개 더 보기" }).click();
  await expect(page.locator(".work-card")).toHaveCount(60);
  await expect(page.getByRole("button", { name: /더 보기$/ })).toHaveCount(0);
  // 찾기: 낱말이 모두 들어 있는 작품만
  await page.getByLabel("작품 찾기").fill("가상 5");
  // 5, 15, 25, 35, 45, 50~59
  await expect(page.locator(".work-card")).toHaveCount(15);
  await expect(
    page.getByRole("status").filter({ hasText: "찾았어요" }),
  ).toHaveText("작품 60개 가운데 15개를 찾았어요.");
  await page.getByLabel("정렬").selectOption("name");
  await expect(page.locator(".work-card h2").first()).toHaveText("가상 작품 5");
  expect(await problems(page)).toEqual([]);
  expect(
    (
      await new AxeBuilder({ page })
        .include(".work-find")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  // 작품을 열었다가 뒤로 돌아와도 찾던 낱말과 정렬이 남는다.
  await page
    .locator(".work-card")
    .first()
    .getByRole("button", { name: "포트폴리오" })
    .click();
  await expect(page).toHaveURL(/#\/portfolio\/seed-5$/);
  await page.goBack();
  await expect(page.getByLabel("작품 찾기")).toHaveValue("가상 5");
  await expect(page.getByLabel("정렬")).toHaveValue("name");
  await expect(page.locator(".work-card")).toHaveCount(15);
  // 새로 고침해도 남는다.
  await page.reload();
  await expect(page.getByLabel("작품 찾기")).toHaveValue("가상 5");
  // 없는 낱말: 빈 결과 안내와 조건 지우기
  await page.getByLabel("작품 찾기").fill("없는낱말 (.*)[");
  await expect(
    page.getByRole("heading", { name: "찾는 작품이 없어요" }),
  ).toBeVisible();
  await page
    .locator(".empty")
    .getByRole("button", { name: "조건 지우기" })
    .click();
  await expect(page.getByLabel("작품 찾기")).toHaveValue("");
  // 단추가 사라져도 초점을 잃지 않는다.
  await expect(page.getByLabel("작품 찾기")).toBeFocused();
  await page.getByRole("button", { name: "작품 24개 더 보기" }).click();
  await expect(
    page.locator(".work-card").nth(24).getByRole("button").first(),
  ).toBeFocused();
  await expect(page.locator(".work-card")).toHaveCount(48);
  // 좁은 화면에서도 넘치지 않는다.
  await page.setViewportSize({ width: 320, height: 640 });
  expect(await problems(page)).toEqual([]);
});
test("복사본 만들기: 지금 편집본을 옮긴 새 작품이 생기고 원래 작품은 그대로다", async ({
  page,
}) => {
  await start(page);
  await page.goto("#/library");
  const first = page.locator(".work-card").first();
  const title = await first.locator("h2").innerText();
  await first.getByRole("button", { name: `${title} 복사본 만들기` }).click();
  await expect(page.locator(".toast")).toContainText(
    `「${title} (복사본)」을 만들었어요.`,
  );
  await expect(page.locator(".work-card")).toHaveCount(2);
  await expect(page.locator(".work-card h2").first()).toHaveText(
    `${title} (복사본)`,
  );
  await expect(page.locator(".work-card h2").nth(1)).toHaveText(title);
  // 복사본은 따로 저장된 작품이라 새로 고침해도 남고, 지워도 원래 작품은 남는다.
  await page.reload();
  await expect(page.locator(".work-card")).toHaveCount(2);
  await page.getByRole("button", { name: `${title} (복사본) 삭제` }).click();
  await page
    .locator("dialog[open] button.danger, dialog[open] button")
    .filter({ hasText: /삭제/ })
    .last()
    .click();
  await expect(page.locator(".work-card")).toHaveCount(1);
  await expect(page.locator(".work-card h2")).toHaveText(title);
});
test("미션 찾기: 미션을 열었다가 뒤로 돌아와도 찾던 낱말과 상태가 남는다", async ({
  page,
}) => {
  await page.goto("#/missions");
  await page.getByLabel("미션 찾기").fill("타이머");
  await page.getByLabel("진행 상태").selectOption("new");
  const count = await page.locator("button.mission-card").count();
  expect(count).toBeGreaterThan(0);
  await page.locator("button.mission-card").first().click();
  await expect(page).toHaveURL(/#\/mission\/timer-/);
  await page.goBack();
  await expect(page.getByLabel("미션 찾기")).toHaveValue("타이머");
  await expect(page.getByLabel("진행 상태")).toHaveValue("new");
  await expect(page.locator("button.mission-card")).toHaveCount(count);
});
test("좁은 화면에서도 글자는 12px, 위쪽 선택 상자는 40px보다 작아지지 않는다", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("#/library");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const sizes = await page.evaluate(() => ({
    nav: [...document.querySelectorAll(".sidebar nav button")].map((el) =>
      parseFloat(getComputedStyle(el).fontSize),
    ),
    top: [
      ...document.querySelectorAll(".mode-select select, .view-menu summary"),
    ].map((el) => el.getBoundingClientRect().height),
  }));
  expect(sizes.nav.length).toBe(4);
  expect(Math.min(...sizes.nav)).toBeGreaterThanOrEqual(12);
  expect(sizes.top.length).toBe(3);
  expect(Math.min(...sizes.top)).toBeGreaterThanOrEqual(40);
  expect(await problems(page)).toEqual([]);
  await page.setViewportSize({ width: 320, height: 640 });
  expect(await problems(page)).toEqual([]);
});
test("화면 보기 메뉴에서 전체 화면을 켜고 끌 수 있다", async ({ page }) => {
  await page.goto("#/missions");
  test.skip(
    !(await page.evaluate(() => document.fullscreenEnabled)),
    "이 브라우저는 전체 화면을 지원하지 않아요",
  );
  await page.getByText("화면 보기", { exact: true }).click();
  await page.getByRole("button", { name: "전체 화면 켜기·끄기" }).click();
  await expect
    .poll(() => page.evaluate(() => Boolean(document.fullscreenElement)))
    .toBe(true);
  await page.getByText("화면 보기", { exact: true }).click();
  await page.getByRole("button", { name: "전체 화면 켜기·끄기" }).click();
  await expect
    .poll(() => page.evaluate(() => Boolean(document.fullscreenElement)))
    .toBe(false);
});
test.describe("먼저 눌러 보는 흐름", () => {
  test.use({
    storageState: async ({ baseURL }, use) => use(playFlow(baseURL ?? LOCAL)),
  });
  test("다음 사용자는 첫 모험부터 시작하고, 이전 사용자의 첫 모험 스티커를 보지 않는다", async ({
    page,
  }) => {
    await page.goto("#/home");
    await page.evaluate(() =>
      localStorage.setItem("ttukttak-vibe:helloSticker", '"done"'),
    );
    await page.goto("#/library");
    await expect(page.getByText("첫 모험 스티커")).toBeVisible();
    await nextUser(page);
    await expect(page).toHaveURL(/#\/hello$/);
    await expect(page.locator(".adventure")).toBeVisible();
    // 새로 고침해도(접어 둔 작품이 있어도) 다음 사용자는 첫 모험부터다.
    await page.goto("#/home");
    await page.reload();
    await expect(page).toHaveURL(/#\/hello$/);
    await page.goto("#/library");
    await expect(page.getByText("첫 모험 스티커")).toHaveCount(0);
    // 모험으로 끝낸 작품은 선반에서 ‘모험 완료’로 보인다.
    const id = await start(page, "timer-1");
    await page.evaluate(async (id) => {
      const db = await new Promise<IDBDatabase>((res) => {
        const r = indexedDB.open("ttukttak-vibe:works-v1", 1);
        r.onsuccess = () => res(r.result);
      });
      const store = () =>
        db.transaction("works", "readwrite").objectStore("works");
      const w = await new Promise<Record<string, unknown>>((res) => {
        const r = store().get(id);
        r.onsuccess = () => res(r.result);
      });
      await new Promise((res) => {
        const tx = db.transaction("works", "readwrite");
        tx.objectStore("works").put({ ...w, adventureDone: true });
        tx.oncomplete = res;
      });
      db.close();
    }, id);
    await page.goto("#/library");
    await page.reload();
    await expect(page.locator(".work-card .pill")).toHaveText("모험 완료");
    await page.goto("#/missions/all");
    await page.getByLabel("진행 상태").selectOption("done");
    await expect(page.locator("button.mission-card")).toHaveCount(1);
  });
});
test("서로 다른 미션은 잇달아 시작해도 모두 만들어지고, 다른 탭도 접어 둔 작품을 따라간다", async ({
  page,
}) => {
  // 같은 단추의 연속 누름만 막는다: 다른 미션 둘을 바로 이어 시작한다.
  await page.goto("#/mission/quiz-1");
  await page
    .getByRole("button", { name: "이 미션 시작하기", exact: true })
    .click();
  await expect(page).toHaveURL(/#\/work\//);
  await page.evaluate(() => (location.hash = "/mission/timer-1"));
  await page
    .getByRole("button", { name: "이 미션 시작하기", exact: true })
    .click();
  await expect(page).toHaveURL(/#\/work\//);
  const id = page.url().match(/#\/work\/([^/]+)/)![1];
  await page.goto("#/library");
  await expect(page.locator(".work-card")).toHaveCount(2);
  // 다른 탭에서 작품을 열어 둔 채, 이 탭에서 다음 사용자를 시작한다.
  const other = await page.context().newPage();
  await other.goto(`#/work/${id}/0`);
  await expect(other.locator("main textarea").first()).toBeVisible();
  await nextUser(page);
  await expect(
    other.getByRole("heading", { name: "이전 사용자의 작품이에요" }),
  ).toBeVisible();
  // 다음 사용자가 다시 넘길 때, 확인 창의 백업에는 접어 둔 작품이 들어가지 않는다.
  await page.goto("#/library");
  await page.getByRole("button", { name: "다음 사용자 시작" }).click();
  await expect(
    page.locator("dialog[open]").getByRole("button", { name: /백업/ }),
  ).toHaveCount(0);
});
