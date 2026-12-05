import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { missions } from "../src/data";
import { makeWork, stageDone } from "../src/model";
import { exportJSON } from "../src/storage";
import { problems } from "./support";
type P = import("@playwright/test").Page;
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
  return page.url().split("/work/")[1].split("/")[0];
};

test("혼자 시작하는 학생: 미션 안내와 목표 정하기가 꼭 필요한 것만 먼저 보여 준다", async ({
  page,
}) => {
  await page.goto("#/mission/quiz-1");
  // 시작 버튼은 하나만 보이고, 다른 시작 방법과 자세한 안내는 접혀 있다.
  await expect(
    page.getByRole("button", { name: "정상 규칙의 새 작품 만들기" }),
  ).toBeHidden();
  await expect(page.getByRole("heading", { name: "완료 기준" })).toBeHidden();
  await page.getByText("완료 기준과 마무리 질문 미리 보기").click();
  await expect(page.getByRole("heading", { name: "완료 기준" })).toBeVisible();
  await axe(page, ".detail-layout");

  const id = await start(page, "quiz-1");
  // 목표 정하기: 제목과 세 칸만 보이고 나머지는 ‘더 자세히’ 안에 있다.
  await expect(page.getByLabel("누가 사용할 앱인가요?")).toBeVisible();
  await expect(page.getByLabel("어떻게 되면 다 만든 걸까요?")).toBeVisible();
  const more = page.getByLabel(
    "같은 것을 또 누르거나 다시 시작하면 어떻게 되나요?",
  );
  await expect(more).toBeHidden();
  await page.getByText("더 자세히 정하기 (하고 싶을 때만)").click();
  await expect(more).toBeVisible();
  // 남은 일을 눈에 띄게 알려 주고, 미리 보기라는 안내가 실행 화면에 있다.
  await expect(page.locator(".todo-note")).toContainText(
    "아직 남은 것예시를 읽고 ‘목표 정했어요’를 눌러요.",
  );
  await expect(page.locator(".preview-early")).toContainText(
    "지금은 미리 보기예요.",
  );
  await axe(page, ".workbench");
  expect(await problems(page)).toEqual([]);
  await page.getByRole("button", { name: "목표 정했어요" }).click();

  // 요청 작성하기: 순서와 ‘계획’이라는 설명이 먼저 나온다.
  await expect(page.locator(".plan-steps li")).toHaveCount(3);
  await expect(page.locator(".plan-steps")).toContainText(
    "여기 쓴 글은 계획이에요.",
  );
  // 3단계부터는 미리 보기 안내가 사라진다.
  await page.goto(`#/work/${id}/2`);
  await expect(page.locator(".preview-early")).toHaveCount(0);
  await expect(page.locator(".settings-help")).toContainText(
    "‘누를 때마다’는 점수가 또 올라요.",
  );
  // 검사 단계: 친구에게 부탁하기는 접혀 있다.
  await page.goto(`#/work/${id}/3`);
  await expect(
    page.getByRole("button", { name: "친구 검사 요청 파일 만들기" }),
  ).toBeHidden();
  expect(await problems(page)).toEqual([]);
});

test("어려운 자료는 일반 입문자 모드에서만 보이고, 자기 평가는 쉬운 문장으로 나온다", async ({
  page,
}) => {
  const id = await start(page, "quiz-1");
  await page.goto(`#/work/${id}/4`);
  const versions = page.locator("details", {
    hasText: "수정 버전 · 비교와 복원",
  });
  await versions.locator("summary").first().click();
  await expect(versions).toContainText("30개까지 남길 수 있어요.");
  await expect(versions).not.toContainText("600KB");
  await expect(
    versions.getByText("설정과 해당 검사 기록 자세히 보기"),
  ).toHaveCount(0);
  const self = page.locator(".rubric-choice").first();
  await expect(self).toContainText("누가 쓸 앱인지 골랐어요.");
  await expect(self).not.toContainText("사용할 사람과 불편한 점을 고른다.");
  await axe(page, ".rubric-choice");

  await page.getByLabel("안내 모드", { exact: true }).selectOption("adult");
  await expect(versions).toContainText("600KB");
  await expect(
    versions.getByText("설정과 해당 검사 기록 자세히 보기").first(),
  ).toBeVisible();
  await expect(self).toContainText("사용할 사람과 불편한 점을 고른다.");
});

test("다섯 단계를 마치면 축하와 다음 미션을 보여 주고, 포트폴리오는 한 일부터 알려 준다", async ({
  page,
}) => {
  const w = makeWork(
    missions.find((m) => m.id === "quiz-4")!,
    true,
  );
  const d = w.draft;
  d.goalReviewed = true;
  d.originalPrompt = "퀴즈를 만들고 싶어요.";
  d.arrangedPrompt = "정리한 요청";
  d.prediction = "점수가 한 번만 오를 거예요.";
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
  d.change.reason = "친구가 읽기 쉽게 고쳤어요.";
  d.reflection = "답을 누르면 정답과 비교해요.";
  d.help = "혼자 했어요.";
  expect(stageDone(d).every(Boolean)).toBe(true);
  await page.goto("#/library");
  await page.locator("input[type=file]").setInputFiles({
    name: "끝낸-작품.json",
    mimeType: "application/json",
    buffer: Buffer.from(exportJSON([w], false)),
  });
  await page.getByRole("button", { name: "작품 열기" }).first().click();
  const id = page.url().split("/work/")[1].split("/")[0];
  await page.goto(`#/work/${id}/4`);
  const finish = page.locator(".finish-panel");
  await expect(finish).toContainText("다섯 단계를 모두 마쳤어요!");
  // 퀴즈의 마지막 미션 다음에는 다음 종류의 첫 미션을 권한다.
  await expect(finish.getByRole("button", { name: /다음 미션/ })).toContainText(
    "다음 미션: 내 선택이 길을 만들어요",
  );
  await axe(page, ".finish-panel");
  await finish.getByRole("button", { name: /다음 미션/ }).click();
  await expect(page).toHaveURL(/#\/mission\/story-1$/);

  await page.goto(`#/portfolio/${id}`);
  await expect(page.locator(".portfolio-gaps h2")).toHaveText(
    "지금까지 5 / 5단계를 기록했어요",
  );
});
