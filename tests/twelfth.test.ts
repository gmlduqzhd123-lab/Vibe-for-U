import { describe, it, expect } from "vitest";
import { missions } from "../src/data";
import { missions as stored } from "../src/missionStore";
import { makeWork } from "../src/model";
import type { ListConfig } from "../src/model";
import {
  addList,
  conditionWords,
  fillList,
  findList,
  initialList,
  reverseList,
} from "../src/engines";
import { validateWork } from "../src/storage";
import { summarize } from "../src/classSummary";
import { observeRanking } from "../src/Observe";
import { stageWords, learningWords } from "../src/WordHelp";
const starter = <T>(id: string) =>
  missions.find((m) => m.id === id)!.starter as T;
describe("목록에서 찾기와 순서 뒤집기", () => {
  it("앞에서부터 견주어 자리를 알려 주고, 없으면 끝까지 견준다", () => {
    const c = starter<ListConfig>("list-6");
    let s = initialList();
    for (const i of [0, 1, 2]) s = addList(c, s, i);
    const found = findList(c, s, 2);
    expect(found.list).toBe(s.list);
    expect(found.event).toContain("3번 견주어 봄 → 3번 자리에 있음");
    expect(findList(c, s, 4).event).toContain(
      "3개를 모두 견주어 봄 → 목록에 없음",
    );
  });
  it("순서를 뒤집으면 맨 뒤가 맨 앞이 되고, 두 번 뒤집으면 처음과 같다", () => {
    const c = starter<ListConfig>("list-7");
    const s = fillList(c, initialList());
    const r = reverseList(s);
    expect(r.list[0]).toBe("4번 주자");
    expect(reverseList(r).list).toEqual(s.list);
    expect(reverseList(initialList()).list).toEqual([]);
  });
});
describe("조건을 읽는 말의 조사", () => {
  it("숫자를 읽었을 때 받침이 없으면 ‘와’, 있으면 ‘과’를 쓴다", () => {
    for (const v of [2, 4, 5, 9, 12, 104])
      expect(conditionWords("eq", v), String(v)).toBe("{v}와 같으면");
    for (const v of [0, 1, 3, 6, 7, 8, 10, 100, 1000])
      expect(conditionWords("eq", v), String(v)).toBe("{v}과 같으면");
    expect(conditionWords("gte", 4)).toBe("{v} 이상이면");
  });
});
describe("미션 글 나눠 불러오기", () => {
  it("받아 온 뒤에는 첫 화면 쪽 모듈도 같은 미션 배열을 본다", () => {
    expect(stored).toBe(missions);
    expect(stored.length).toBe(41);
  });
});
describe("도전 과제 기록과 관찰표", () => {
  it("달성한 도전 과제는 파일 검사를 지나고 학급 요약에 개수로 나온다", () => {
    const w = makeWork(missions[0]);
    w.challengesMet = ["quiz-three"];
    const read = validateWork(JSON.parse(JSON.stringify(w)));
    expect(read.challengesMet).toEqual(["quiz-three"]);
    expect(summarize(read).challenges).toBe(1);
    expect(
      validateWork(JSON.parse(JSON.stringify(makeWork(missions[0])))),
    ).not.toHaveProperty("challengesMet");
    expect(() =>
      validateWork({ ...JSON.parse(JSON.stringify(w)), challengesMet: "x" }),
    ).toThrow();
  });
  it("관찰표는 멈춤을 도움 받음보다 무겁게 세어 많이 막힌 곳부터 보여 준다", () => {
    const marks = Array.from({ length: 8 }, () => [0, 0, 0]);
    marks[2] = [2, 2, 0];
    marks[5] = [3, 3, 1];
    marks[0] = [1, 1, 1];
    const rank = observeRanking(marks);
    expect(rank.map((x) => x.score)).toEqual([4, 2]);
    expect(rank[0].point).toBe("설정을 바꿔 앱을 고친다");
  });
  it("단계에서 보여 주는 낱말은 모두 낱말 풀이에 있다", () => {
    const known = learningWords.map(([w]) => w);
    for (const w of stageWords.flat()) expect(known).toContain(w);
  });
});
