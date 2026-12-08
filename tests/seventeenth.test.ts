import { describe, expect, it } from "vitest";
import { missions } from "../src/data";
import { diagnose } from "../src/diagnose";
import { quickFor } from "../src/quickFix";
import { missionIntro, settle, tweaks } from "../src/adventureData";
import { missionState } from "../src/MissionMap";
import { makeWork } from "../src/model";

const same = (text: string) => text;
describe("모험 모드의 미션별 자료", () => {
  it("기본 미션마다 아이 말투의 짧은 소개가 있다", () => {
    for (const m of missions) {
      const intro = missionIntro[m.id];
      expect(intro, m.id).toBeTruthy();
      expect(intro.split(/\s+/).length, m.id).toBeLessThanOrEqual(9);
    }
  });
  it("버그 찾기 미션은 모두 카드만으로 고쳐진다", () => {
    const bugs = missions.filter((m) => diagnose(m.starter).length);
    expect(bugs.length).toBeGreaterThanOrEqual(12);
    for (const m of bugs) {
      let config = m.starter;
      for (let i = 0; i < 5 && diagnose(config).length; i++) {
        const finding = diagnose(config)[0];
        const quick = quickFor(config, finding);
        expect(quick, `${m.id}: ${finding.id}`).toBeTruthy();
        config = quick!.apply(config, finding);
      }
      expect(diagnose(config), m.id).toEqual([]);
    }
  });
  it("버그가 없는 미션은 모두 ‘한 가지 바꾸기’ 카드가 있고, 고르면 설정이 바뀌되 새 문제는 생기지 않는다", () => {
    const plain = missions.filter((m) => !diagnose(m.starter).length);
    for (const m of plain) {
      const cards = tweaks[m.id];
      expect(cards?.length, m.id).toBeGreaterThanOrEqual(2);
      const results = cards.map((card) => card.apply(m.starter, same));
      // 적어도 한 장은 처음 설정을 실제로 바꾼다(되돌리는 카드는 처음 설정과 같을 수 있다).
      expect(
        results.some((r) => JSON.stringify(r) !== JSON.stringify(m.starter)),
        m.id,
      ).toBe(true);
      for (const [i, r] of results.entries()) {
        expect(diagnose(r), `${m.id} ${cards[i].label}`).toEqual([]);
        // 두 장을 이어서 골라도 문제가 생기지 않는다.
        for (const other of cards)
          expect(
            diagnose(other.apply(r, same)),
            `${m.id} ${cards[i].label} → ${other.label}`,
          ).toEqual([]);
      }
    }
  });
  it("바꾼 설정에 맞춰 목표도 함께 맞춘다", () => {
    const loop = missions.find((m) => m.id === "loop-1")!.starter;
    const changed = settle({ ...loop, change: 700 } as typeof loop);
    expect(changed.kind === "loop" && changed.goal).toBe(4900);
  });
  it("모험으로 끝낸 미션은 지도에서도 끝낸 것으로 보인다", () => {
    const w = makeWork(missions[0]);
    expect(missionState([w], missions[0].id)).toBe("doing");
    expect(missionState([{ ...w, adventureDone: true }], missions[0].id)).toBe(
      "done",
    );
  });
});
