import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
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

test("목록에서 찾기와 순서 뒤집기", async ({ page }) => {
  const id = await start(page, "list-6");
  await page.goto(`#/work/${id}/2`);
  const preview = page.locator(".preview-panel");
  for (const name of ["하늘", "바다", "나무"])
    await preview.getByRole("button", { name, exact: true }).click();
  await preview.getByLabel("찾을 낱말").selectOption({ label: "나무" });
  await preview.getByRole("button", { name: "목록에서 찾기" }).click();
  await expect(preview.locator(".rule-message")).toHaveText(
    "「나무」 → 3번 자리에 있어요.",
  );
  await preview.getByLabel("찾을 낱말").selectOption({ label: "노을" });
  await preview.getByRole("button", { name: "목록에서 찾기" }).click();
  await expect(preview.locator(".rule-message")).toHaveText(
    "「노을」 → 목록에 없어요.",
  );
  await preview.getByRole("button", { name: "순서 뒤집기" }).click();
  await expect(preview.locator(".list-items li")).toHaveText([
    "나무",
    "바다",
    "하늘",
  ]);
  await axe(page, ".preview-panel");
  expect(await problems(page)).toEqual([]);
});

test("다른 앱 종류: 조사와 쉬운 설명, 접어 둔 어려운 설정", async ({
  page,
}) => {
  // 분류: ‘4와 같으면’처럼 조사가 맞고, 카드 묶음을 접을 수 있다.
  let id = await start(page, "sort-1");
  await page.goto(`#/work/${id}/2`);
  const preview = page.locator(".preview-panel");
  await expect(preview).toContainText("다리 수 4와 같으면");
  await expect(preview).toContainText("다리 수 2와 같으면");
  const cards = page.locator(".settings-group");
  await expect(cards.locator("summary")).toContainText(
    "카드 (1~12장) · 지금 5장",
  );
  await expect(page.getByLabel("카드 2 · 들어갈 바구니")).toBeVisible();
  // 이야기: 장면 이름표 대신 장면 제목을 보여 준다.
  id = await start(page, "story-1");
  await page.goto(`#/work/${id}/2`);
  await expect(preview.locator(".trace")).toContainText(
    "현재 장면: 숲속의 작은 갈림길",
  );
  await expect(preview.locator(".trace")).not.toContainText("ID");
  // 반복: 멈춤 조건과 반복 안의 조건은 접혀 있다가 펼치면 나온다.
  id = await start(page, "loop-1");
  await page.goto(`#/work/${id}/2`);
  await expect(page.getByLabel("멈추는 방법")).toBeHidden();
  await page.getByText("더 해 보기 · 멈춤 조건과 반복 안의 조건").click();
  await expect(page.getByLabel("멈추는 방법")).toBeVisible();
  await axe(page, ".settings");
});

test("혼자 하는 학생 도우미: 지금 뭐 하면 돼요, 낱말 뜻, 친구에게 미션 내기", async ({
  page,
  browser,
}) => {
  const id = await start(page, "quiz-3");
  await page.goto(`#/work/${id}/3`);
  // 아직 1단계를 확인하지 않았으므로 그 단계로 안내한다.
  await page.getByRole("button", { name: "지금 뭐 하면 돼요?" }).click();
  const help = page.locator(".help-row");
  await expect(help).toContainText("1단계 목표 정하기");
  await axe(page, ".help-row");
  await help.getByRole("button", { name: "그 단계로 가기 →" }).click();
  await expect(page).toHaveURL(new RegExp(`#/work/${id}/0$`));
  await expect(help).toContainText("지금 이 화면에서 하면 돼요.");

  // 낱말 뜻: 검사 단계에서 ‘버그’를 누르면 그 자리에서 뜻이 나온다.
  await page.goto(`#/work/${id}/3`);
  const words = page.locator(".word-help");
  await words.getByRole("button", { name: "버그", exact: true }).click();
  await expect(words.getByRole("status")).toContainText(
    "버그: 기대한 것과 다르게 움직이는 부분이에요.",
  );
  await axe(page, ".word-help");
  await words.getByRole("button", { name: "버그", exact: true }).click();
  await expect(words.getByRole("status")).toBeEmpty();

  // 친구에게 미션 내기: 만든 파일을 다른 기기에서 가져오면 미션 목록에 생긴다.
  await page.goto(`#/work/${id}/4`);
  const make = page.locator(".friend-mission");
  await make.locator("summary").click();
  const button = make.getByRole("button", { name: "친구 미션 파일 만들기" });
  await expect(button).toBeDisabled();
  await make.getByLabel("미션 이름").fill("점수 버그를 잡아라");
  await make
    .getByLabel("친구가 먼저 예상할 질문")
    .fill("같은 답을 두 번 누르면 몇 점일까?");
  await make.getByLabel("친구가 할 일").fill("점수가 한 번만 오르게 고쳐 줘.");
  await make.getByLabel("이렇게 되면 성공").fill("또 눌러도 1점 그대로다.");
  await axe(page, ".friend-mission");
  const download = page.waitForEvent("download");
  await button.click();
  const file = await (await download).path();
  const context = await browser.newContext({
    baseURL: test.info().project.use.baseURL,
  });
  const friend = await context.newPage();
  await friend.goto("#/library");
  await friend.locator("input[type=file]").setInputFiles(file!);
  // 가져오기가 끝났다는 알림을 본 뒤에 미션 목록으로 간다.
  await expect(friend.locator(".toast")).toBeVisible();
  await friend.goto("#/missions");
  const card = friend.locator(".mission-card", {
    hasText: "점수 버그를 잡아라",
  });
  await expect(card).toContainText("학습용 오류 포함");
  await card.click();
  await expect(friend.locator("main")).toContainText(
    "같은 답을 두 번 누르면 몇 점일까?",
  );
  await context.close();
});

test("도전 과제를 달성하면 작품에 남아 포트폴리오에 나온다", async ({
  page,
}) => {
  const id = await start(page, "list-5");
  await page.goto(`#/work/${id}/2`);
  await page.getByLabel("가장 많은 개수 (1~12)").fill("5");
  await page.goto(`#/work/${id}/4`);
  await expect(page.getByText("기기에 저장됨", { exact: true })).toBeVisible();
  // 설정을 다시 바꿔도 달성한 기록은 남는다.
  await page.goto(`#/work/${id}/2`);
  await page.getByLabel("가장 많은 개수 (1~12)").fill("4");
  await page.goto(`#/work/${id}/4`);
  const panel = page.locator(".challenge-panel");
  await panel.locator("summary").click();
  await expect(panel.locator(".challenge-list li").first()).toContainText(
    "달성!",
  );
  await page.goto(`#/portfolio/${id}`);
  await expect(page.locator(".portfolio")).toContainText("달성한 도전 과제");
  await expect(page.locator(".portfolio")).toContainText(
    "낱말을 6개 이상 만들고, 5개까지만 들어가며",
  );
});

test("휴대전화 화면: 실행 화면으로 가는 버튼과 관찰표", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const id = await start(page, "quiz-1");
  await page.goto(`#/work/${id}/2`);
  // 좁은 화면에서는 적는 곳과 앱을 탭으로 나눠 한 번에 하나만 보여 준다.
  const preview = page.locator(".preview-panel");
  await expect(preview).toBeHidden();
  await page.getByRole("button", { name: "앱 눌러 보러 가기 →" }).click();
  await expect(preview).toBeVisible();
  await expect(page.locator(".editing-panel")).toBeHidden();
  await page.getByRole("button", { name: "적기·고치기" }).click();
  await expect(page.locator(".editing-panel")).toBeVisible();
  expect(await problems(page)).toEqual([]);

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("#/teacher");
  await page.getByRole("button", { name: "과정 평가표", exact: true }).click();
  const sheet = page.locator(".observe");
  await sheet.locator("summary").click();
  await sheet
    .getByLabel("설정을 바꿔 앱을 고친다 · 학생 1")
    .selectOption({ label: "멈춤" });
  await sheet
    .getByLabel("내 말로 요청을 적는다 · 학생 2")
    .selectOption({ label: "도움 받음" });
  await expect(sheet.getByRole("status")).toHaveText(
    "가장 많이 막힌 곳: 설정을 바꿔 앱을 고친다 / 내 말로 요청을 적는다",
  );
  await axe(page, ".observe");
  // 새로고침해도 적은 내용이 남는다.
  await page.reload();
  await page.getByRole("button", { name: "과정 평가표", exact: true }).click();
  await page.locator(".observe summary").click();
  await expect(
    page.locator(".observe").getByLabel("설정을 바꿔 앱을 고친다 · 학생 1"),
  ).toHaveValue("3");
});
