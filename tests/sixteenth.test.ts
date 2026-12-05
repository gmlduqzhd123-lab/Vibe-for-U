import { describe, expect, it } from "vitest";
import { missions } from "../src/data";
import { diagnose } from "../src/diagnose";
import { quickFixes } from "../src/quickFix";
import { makeWork } from "../src/model";
import { validateWork } from "../src/storage";
import { stickers } from "../src/Pages";

describe("모험 모드", () => {
  it("고르기 카드로 고치면 그 문제가 사라진다", () => {
    let fixed = 0;
    for (const m of missions) {
      let config = m.starter;
      // 문제가 여러 개면 카드를 한 번씩 더 고른다.
      for (let i = 0; i < 4; i++) {
        const finding = diagnose(config)[0];
        const quick = finding && quickFixes[finding.id];
        if (!quick) break;
        const next = quick.apply(config);
        expect(
          diagnose(next).map((f) => f.id),
          `${m.id}: ${finding.id}`,
        ).not.toContain(finding.id);
        config = next;
        fixed++;
      }
    }
    // 버그 찾기 미션 대부분은 설정 화면 없이 카드만으로 고칠 수 있다.
    expect(fixed).toBeGreaterThanOrEqual(8);
  });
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
