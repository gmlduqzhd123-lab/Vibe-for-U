import { describe, expect, it } from "vitest";
import { missions } from "../src/data";
import { diagnose } from "../src/diagnose";
import { quickFixes } from "../src/quickFix";
import { makeWork } from "../src/model";
import { validateWork } from "../src/storage";
import { stickers } from "../src/Pages";

describe("모험 모드", () => {
  it("고르기 카드가 있는 문제는 모두 실제 진단 이름이다", () => {
    const found = new Set(
      missions.flatMap((m) => diagnose(m.starter).map((f) => f.id)),
    );
    for (const id of Object.keys(quickFixes)) expect(found, id).toContain(id);
  });
  it("모험을 끝낸 표시는 저장했다 읽어도 남고, 스티커로 센다", () => {
    const w = { ...makeWork(missions[0]), adventureDone: true };
    const read = validateWork(JSON.parse(JSON.stringify(w)));
    expect(read.adventureDone).toBe(true);
    expect(stickers([read]).done.map((m) => m.id)).toEqual([missions[0].id]);
    const plain = validateWork(
      JSON.parse(JSON.stringify(makeWork(missions[0]))),
    );
    expect("adventureDone" in plain).toBe(false);
    expect(stickers([plain]).done).toEqual([]);
  });
});
