import { test, expect } from "@playwright/test";
import { LOCAL, playFlow } from "../playwright.config";
import AxeBuilder from "@axe-core/playwright";
import { problems } from "./support";
type P = import("@playwright/test").Page;
// 이 파일은 어린이 모드의 기본인 ‘먼저 눌러 보는 흐름’을 다룬다. 다른 시나리오가 쓰는 활동지 순서 설정을 비운다.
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

test("첫 화면: 읽기 전에 바로 눌러 보고 버그를 스스로 찾는다", async ({
  page,
}) => {
  await page.goto("");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "이 퀴즈, 뭔가 이상해요!",
  );
  const tryIt = page.locator(".home-try");
  const say = tryIt.getByRole("status");
  await expect(say).toContainText("먼저 정답을 눌러 볼래요?");
  await tryIt.getByRole("button", { name: "리모컨" }).click();
  await expect(say).toContainText("다른 답도 눌러 봐요.");
  const right = tryIt.getByRole("button", { name: "햇빛과 물" });
  await right.click();
  await expect(tryIt.getByTestId("home-try-score")).toHaveText("1점");
  await expect(say).toContainText("같은 답을 한 번 더 눌러 볼래요?");
  await right.click();
  await expect(say).toContainText("문제는 하나인데 2점이 됐어요!");
  await axe(page, ".role-home-content");
  expect(await problems(page)).toEqual([]);
  await tryIt.getByRole("button", { name: "버그 고치러 가기 →" }).click();
  await expect(page).toHaveURL(/#\/try\/fix$/);
});

test("먼저 눌러 보는 흐름: 눌러 보기 → 고쳐 보기 → 자랑하기 순서로 간다", async ({
  page,
}) => {
  await page.goto("#/mission/quiz-3");
  await page
    .getByRole("button", { name: "이 미션 시작하기", exact: true })
    .click();
  await toWorkshop(page);
  // 공작소도 글쓰기가 아니라 ‘눌러 보기’(예상하고 실행)부터 나온다.
  await expect(page).toHaveURL(/\/work\/[^/]+\/2$/);
  const id = page.url().split("/work/")[1].split("/")[0];
  const stages = page
    .getByRole("navigation", { name: "학습 단계" })
    .getByRole("button");
  await expect(stages).toContainText([
    "눌러 보기예상하고 실행",
    "고쳐 보기검사하고 수정",
    "자랑하기목표 정하기",
    "자랑하기요청 작성하기",
    "자랑하기설명하고 저장",
  ]);
  await expect(page.locator(".step-heading")).toContainText("STEP 01");
  await expect(page.locator(".step-heading .guide")).toContainText(
    "먼저 눌러 봐요!",
  );
  // 글로 적는 대신 골라서 예상한다. 고른 말이 예상 칸에 들어간다.
  const guess = page.locator(".guess-choices");
  await guess
    .getByRole("button", { name: "세 번 눌러도 1점일 것 같아요." })
    .click();
  await expect(page.getByLabel("실행 전 나의 예상")).toHaveValue(
    "세 번 눌러도 1점일 것 같아요.",
  );
  await axe(page, ".guess-choices");
  // 이 장면에서는 설정이 접혀 있다.
  await expect(page.getByLabel("채점 규칙")).toBeHidden();
  const answer = page.locator(".preview-panel .answers button").first();
  for (let i = 0; i < 3; i++) await answer.click();
  await expect(page.locator(".preview-panel").getByTestId("score")).toHaveText(
    "3점",
  );
  await page.getByRole("button", { name: "다음 단계" }).click();

  // 고쳐 보기: 설정이 바로 여기에 있고, 고치면 길잡이가 알려 준다.
  await expect(page).toHaveURL(new RegExp(`/work/${id}/3$`));
  await expect(page.locator(".step-heading")).toContainText("STEP 02");
  await expect(page.locator(".fix-cheer")).toHaveCount(0);
  await page.getByLabel("채점 규칙").selectOption("once");
  await expect(page.locator(".fix-cheer")).toContainText("버그를 고쳤어요!");
  await axe(page, ".fix-cheer");
  expect(await problems(page)).toEqual([]);
  await page.getByRole("button", { name: "다음 단계" }).click();

  // 자랑하기: 목표 → 요청 → 설명 순서로 이어진다.
  await expect(page).toHaveURL(new RegExp(`/work/${id}/0$`));
  await expect(page.locator(".step-heading")).toContainText("STEP 03");
  await page.getByRole("button", { name: "목표 정했어요" }).click();
  await expect(page).toHaveURL(new RegExp(`/work/${id}/1$`));
  await page.getByRole("button", { name: "다음 단계" }).click();
  await expect(page).toHaveURL(new RegExp(`/work/${id}/4$`));
  await expect(
    page.getByRole("button", { name: "이 과정 버전으로 저장" }),
  ).toBeVisible();

  // ‘지금 뭐 하면 돼요?’도 이 순서를 따른다. 설정을 고쳤으므로 다시 눌러 확인하라고 첫 장면을 알려 준다.
  await page.getByRole("button", { name: "지금 뭐 하면 돼요?" }).click();
  await expect(page.locator(".help-row")).toContainText("1단계 예상하고 실행");
});

test("활동지 순서로 바꾸면 1→5단계로 돌아가고, 일반 입문자 모드는 언제나 그 순서다", async ({
  page,
}) => {
  await page.goto("#/mission/quiz-1");
  await page.getByText("화면 보기", { exact: true }).click();
  await page.getByLabel("활동지 순서로 하기 (1→5단계)").check();
  await page
    .getByRole("button", { name: "이 미션 시작하기", exact: true })
    .click();
  await expect(page).toHaveURL(/\/work\/[^/]+\/0$/);
  await expect(
    page.getByRole("navigation", { name: "학습 단계" }).getByRole("button"),
  ).toContainText([
    "목표 정하기",
    "요청 작성하기",
    "예상하고 실행",
    "검사하고 수정",
    "설명하고 저장",
  ]);
  await expect(page.locator(".scene-name")).toHaveCount(0);
  // 새로고침해도 고른 순서가 남는다.
  await page.reload();
  await page.getByText("화면 보기", { exact: true }).click();
  await expect(page.getByLabel("활동지 순서로 하기 (1→5단계)")).toBeChecked();
  await page.getByLabel("활동지 순서로 하기 (1→5단계)").uncheck();
  await expect(page.locator(".scene-name")).toHaveCount(5);
  await page.getByLabel("안내 모드", { exact: true }).selectOption("adult");
  await expect(page.locator(".scene-name")).toHaveCount(0);
  await expect(page.getByLabel("활동지 순서로 하기 (1→5단계)")).toHaveCount(0);
});

test("모험 지도가 미션의 첫 화면이고, 끝낸 미션은 스티커가 된다", async ({
  page,
}) => {
  await page.goto("#/missions");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "나의 미션 지도",
  );
  await expect(page.locator(".guide")).toContainText("‘여기부터’ 표시가");
  // 길마다 아직 끝내지 않은 첫 미션에 ‘여기부터’가 붙는다.
  await expect(page.locator(".map-row.quiz .map-stop.next")).toHaveCount(1);
  await expect(
    page.getByRole("button", {
      name: "퀴즈 1 · 선택이 정답을 만났을 때 · 아직 시작하지 않음 · 여기부터",
    }),
  ).toBeVisible();
  await axe(page, ".mission-map");
  expect(await problems(page)).toEqual([]);
  await page.getByRole("button", { name: "목록으로 보기" }).click();
  await expect(page).toHaveURL(/#\/missions\/all$/);
  await expect(page.locator(".mission-card")).toHaveCount(41);

  await page.goto("#/library");
  const shelf = page.locator(".sticker-shelf");
  await expect(shelf).toContainText("아직 스티커가 없어요.");
  await expect(shelf).toContainText("미션 스티커 0개");
  await axe(page, ".sticker-shelf");
});
