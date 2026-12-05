import { test, expect } from "@playwright/test";
import { LOCAL, playFlow } from "../playwright.config";
import AxeBuilder from "@axe-core/playwright";
import { missions } from "../src/data";
import { makeWork } from "../src/model";
import { exportJSON } from "../src/storage";
import { problems } from "./support";
type P = import("@playwright/test").Page;
// 어린이 모드의 기본인 ‘먼저 눌러 보는 흐름’을 앱 종류마다, 휴대전화 크기에서도 끝까지 따라가 본다.
test.use({
  storageState: async ({ baseURL }, use) => use(playFlow(baseURL ?? LOCAL)),
});
// 미션을 시작하면 모험 화면이 먼저 나온다. 이 시나리오들은 공작소의 새 순서를 다루므로 공작소로 건너간다.
const toWorkshop = async (page: P, name = "공작소에서 하기") => {
  await expect(page).toHaveURL(/\/play\/[^/]+$/);
  await page.getByRole("button", { name, exact: true }).click();
};
const axe = async (page: P, sel: string) =>
  expect(
    (
      await new AxeBuilder({ page })
        .include(sel)
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
const start = async (page: P, id: string) => {
  await page.goto(`#/mission/${id}`);
  await page
    .getByRole("button", { name: "이 미션 시작하기", exact: true })
    .click();
  await toWorkshop(page);
  await expect(page).toHaveURL(/\/work\/[^/]+\/2$/);
  return page.url().split("/work/")[1].split("/")[0];
};

for (const id of [
  "story-3",
  "timer-3",
  "pattern-3",
  "rule-3",
  "sort-3",
  "loop-3",
  "list-3",
])
  test(`새 순서로 끝까지: ${id}`, async ({ page }) => {
    const work = await start(page, id);
    // 눌러 보기: 버그가 있다는 표시를 미리 보여 주지 않고, 보기를 골라 예상한다.
    await expect(page.locator(".workspace-meta")).not.toContainText(
      "학습용 오류 규칙 포함",
    );
    const guess = page.locator(".guess-choices button");
    await expect(guess).toHaveCount(2);
    await guess.first().click();
    await expect(guess.first()).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByLabel("실행 전 나의 예상")).not.toHaveValue("");
    await expect(page.locator(".settings-peek")).not.toHaveAttribute(
      "open",
      "",
    );
    expect(await problems(page)).toEqual([]);
    await page.getByRole("button", { name: "다음 단계" }).click();

    // 고쳐 보기: 설정이 정해진 높이 안에 있어 자동 검사가 화면 밖으로 멀리 밀리지 않는다.
    await expect(page).toHaveURL(new RegExp(`/work/${work}/3$`));
    await expect(page.locator(".workspace-meta")).toContainText(
      "학습용 오류 규칙 포함",
    );
    const box = page.locator(".settings-fix .settings-scroll");
    await expect(box).toBeVisible();
    expect((await box.boundingBox())!.height).toBeLessThanOrEqual(420);
    await expect(
      page.getByRole("button", { name: "현재 설정 자동 검사", exact: true }),
    ).toBeVisible();
    await axe(page, ".settings-fix");
    expect(await problems(page)).toEqual([]);
    await page.getByRole("button", { name: "다음 단계" }).click();

    // 자랑하기: 목표 → 요청 → 설명
    await expect(page).toHaveURL(new RegExp(`/work/${work}/0$`));
    await expect(page.locator(".preview-early")).toHaveCount(0);
    await page.getByRole("button", { name: "목표 정했어요" }).click();
    await expect(page).toHaveURL(new RegExp(`/work/${work}/1$`));
    await page.getByRole("button", { name: "다음 단계" }).click();
    await expect(page).toHaveURL(new RegExp(`/work/${work}/4$`));
    expect(await problems(page)).toEqual([]);
  });

test("휴대전화: 예상을 고르면 바로 앱을 눌러 볼 수 있다", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const id = await start(page, "quiz-3");
  const app = page.locator(".preview-panel");
  // 예상하기 전에는 적는 곳이 먼저 보인다.
  await expect(app).toBeHidden();
  await page
    .locator(".guess-choices button", { hasText: "세 번 눌러도 1점" })
    .click();
  await expect(app).toBeVisible();
  const answer = app.locator(".answers button").first();
  await answer.click();
  await answer.click();
  await expect(app.getByTestId("score")).toHaveText("2점");
  expect(await problems(page)).toEqual([]);
  // 예상을 이미 고른 작품을 다시 열면 눌러 보기 장면은 앱부터 보여 준다.
  await expect(page.getByText("기기에 저장됨", { exact: true })).toBeVisible();
  await page.goto("#/library");
  await page.goto(`#/work/${id}/2`);
  await expect(app).toBeVisible();
  await page.goto(`#/work/${id}/3`);
  await expect(page.locator(".editing-panel")).toBeVisible();
});

test("첫 화면에서 찾은 버그는 3분 체험에서 고치기부터 이어진다", async ({
  page,
}) => {
  await page.goto("");
  const right = page
    .locator(".home-try")
    .getByRole("button", { name: "햇빛과 물" });
  await right.click();
  await right.click();
  await page.getByRole("button", { name: "버그 고치러 가기 →" }).click();
  await expect(page).toHaveURL(/#\/try\/fix$/);
  // 같은 버그를 다시 찾게 하지 않고 고치기 단계에서 시작한다.
  await expect(
    page.getByRole("heading", {
      name: "3 한 가지 규칙을 고치고 다시 검사해요",
    }),
  ).toBeVisible();
  await expect(page.locator(".try-content .guide")).toContainText(
    "방금 찾은 버그를 여기서 고쳐요.",
  );
  await page.getByLabel("채점 규칙").selectOption("once");
  const answer = page.getByRole("button", { name: "정답 햇빛과 물" });
  for (let i = 0; i < 3; i++) await answer.click();
  await expect(page.getByTestId("trial-score")).toHaveText("1점");
  await expect(
    page.getByRole("heading", { name: "같은 행동으로 확인했어요" }),
  ).toBeVisible();
  await axe(page, ".try-content");
  // 처음부터 하는 3분 체험은 예상하기부터 그대로다.
  await page.goto("#/try");
  await expect(
    page.getByRole("heading", { name: "1 먼저 예상해요" }),
  ).toBeVisible();
});

test("끝내면 스티커를 보여 주고, 교사에게 순서가 바뀐 것을 알린다", async ({
  page,
}) => {
  const w = makeWork(
    missions.find((m) => m.id === "quiz-1")!,
    true,
  );
  const d = w.draft;
  d.goalReviewed = true;
  d.originalPrompt = "퀴즈를 만들고 싶어요.";
  d.arrangedPrompt = "정리한 요청";
  d.prediction = "칭찬하는 말이 나올 거예요.";
  d.runRevision = d.revision;
  d.checks = [
    {
      id: "c1",
      label: "정답 선택",
      expected: "1점",
      actual: "1점이 나왔어요.",
      source: "self",
      status: "pass",
      revision: d.revision,
      at: w.createdAt,
    },
  ];
  d.change.reason = "읽기 쉽게 고쳤어요.";
  d.reflection = "답을 누르면 정답과 비교해요.";
  d.help = "혼자 했어요.";
  await page.goto("#/library");
  await page.locator("input[type=file]").setInputFiles({
    name: "끝낸-작품.json",
    mimeType: "application/json",
    buffer: Buffer.from(exportJSON([w], false)),
  });
  await page.getByRole("button", { name: "작품 열기" }).first().click();
  const id = page.url().split("/work/")[1].split("/")[0];
  await page.goto(`#/work/${id}/4`);
  const sticker = page.locator(".finish-sticker");
  await expect(sticker).toContainText("스티커를 받았어요!");
  await expect(sticker.locator(".sticker")).toContainText(
    "선택이 정답을 만났을 때",
  );
  await axe(page, ".finish-panel");
  await sticker.getByRole("button", { name: "내 스티커 판 보기 →" }).click();
  await expect(page.locator(".sticker-shelf")).toContainText("미션 스티커 1개");

  await page.goto("#/teacher");
  await expect(page.locator(".flow-note")).toContainText(
    "‘활동지 순서로 하기’를 켜 주세요.",
  );
  await axe(page, ".flow-note");
});

test("영어 화면: 새 순서의 글과 버전 이름이 영어로 나온다", async ({
  page,
}) => {
  await page.goto("#/mission/quiz-3");
  await page.getByLabel("언어 · Language").selectOption("en");
  await page
    .getByRole("button", { name: "Start this mission", exact: true })
    .click();
  await toWorkshop(page, "Do it in the workshop");
  await expect(page.locator(".step-heading .guide")).toContainText(
    "Press it first!",
  );
  await expect(page.locator(".guess-choices button").first()).toHaveText(
    "I think it'll be 1 point even if I press three times.",
  );
  const versions = page.locator("details.versions");
  await versions.locator("summary").first().click();
  await expect(versions.locator(".version-list")).toContainText(
    "V1 · Starting work",
  );
  await expect(versions.locator(".version-list")).toContainText(
    "The mission's starting settings",
  );
  // 미션 글에 한국어 설정 이름이 남아 있지 않다.
  await page.goto("#/mission/quiz-3");
  await expect(page.locator("main")).not.toContainText(/[가-힣]/);
});
