import { describe, expect, it } from "vitest";
import { missions } from "../src/data";
import { makeWork, missionState, workFinished } from "../src/model";
import type { Work } from "../src/model";
import {
  LIBRARY_FIND_FROM,
  LIBRARY_PAGE,
  missionState as fromPages,
  sortWorks,
  workMatches,
} from "../src/Pages";
// 열여덟 번째 묶음: 작품 선반 찾기·정렬, 미션 상태를 한곳에서 판단하기.
const work = (id: string, title: string, at: string): Work => {
  const w = makeWork(missions.find((m) => m.id === id)!);
  return { ...w, updatedAt: at, draft: { ...w.draft, title } };
};
describe("작품 선반 찾기와 정렬", () => {
  const a = work("quiz-1", "우리 반 퀴즈 10", "2026-01-03T00:00:00.000Z");
  const b = work("timer-1", "청소 타이머", "2026-01-01T00:00:00.000Z");
  const c = work("quiz-2", "우리 반 퀴즈 2", "2026-01-02T00:00:00.000Z");
  it("낱말이 모두 작품 이름이나 앱 종류 이름에 있어야 찾는다", () => {
    expect(workMatches(a, "우리 퀴즈")).toBe(true);
    expect(workMatches(a, "우리 타이머")).toBe(false);
    expect(workMatches(b, "타이머", "타이머")).toBe(true);
    expect(workMatches(b, "   ")).toBe(true);
    // 앱 종류 이름으로도 찾는다(영어 화면에서는 영어 이름).
    expect(workMatches(a, "QUIZ", "Quiz")).toBe(true);
    // 특수문자를 넣어도 오류 없이 못 찾을 뿐이다.
    expect(workMatches(a, "(.*)[")).toBe(false);
  });
  it("최근에 고친 순·오래된 순·이름순으로 놓고 원래 배열은 바꾸지 않는다", () => {
    const list = [b, a, c];
    expect(sortWorks(list, "recent").map((w) => w.id)).toEqual([
      a.id,
      c.id,
      b.id,
    ]);
    expect(sortWorks(list, "old").map((w) => w.id)).toEqual([b.id, c.id, a.id]);
    // 이름 속 숫자는 수로 견준다(2가 10보다 앞).
    expect(sortWorks(list, "name").map((w) => w.draft.title)).toEqual([
      "우리 반 퀴즈 2",
      "우리 반 퀴즈 10",
      "청소 타이머",
    ]);
    // 모르는 정렬 이름은 최근에 고친 순으로 본다.
    expect(sortWorks(list, "???")[0].id).toBe(a.id);
    expect(list.map((w) => w.id)).toEqual([b.id, a.id, c.id]);
  });
  it("작품 1,000개도 찾기와 정렬이 금방 끝난다", () => {
    const many = Array.from({ length: 1000 }, (_, i) => ({
      ...a,
      id: `w${i}`,
      updatedAt: new Date(2026, 0, 1, 0, i).toISOString(),
      draft: { ...a.draft, title: `가상 작품 ${i}` },
    }));
    const start = performance.now();
    const found = sortWorks(
      many.filter((w) => workMatches(w, "작품 7", "퀴즈")),
      "name",
    );
    expect(performance.now() - start).toBeLessThan(200);
    // 낱말마다 따로 찾으므로 이름에 7이 들어간 작품 모두(0~999 가운데 271개)
    expect(found).toHaveLength(271);
    expect(found[0].draft.title).toBe("가상 작품 7");
    expect(LIBRARY_PAGE).toBeLessThan(found.length);
    expect(LIBRARY_FIND_FROM).toBeGreaterThan(1);
  });
});
describe("미션 상태", () => {
  it("모험으로 끝낸 미션은 목록과 지도에서 똑같이 끝낸 미션이다", () => {
    const w = work("quiz-1", "퀴즈", "2026-01-01T00:00:00.000Z");
    expect(fromPages).toBe(missionState);
    expect(workFinished(w)).toBe(false);
    expect(missionState("quiz-1", [w])).toBe("doing");
    expect(missionState("quiz-1", [{ ...w, adventureDone: true }])).toBe(
      "done",
    );
    expect(missionState("quiz-2", [{ ...w, adventureDone: true }])).toBe("new");
  });
});
