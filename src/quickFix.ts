import type { Config, Direction } from "./model";
import { narrowFirst } from "./model";
import type { Finding } from "./diagnose";
import { dirNames, reachable } from "./engines";
// 모험 모드의 ‘고치기’: 맞춤 힌트가 찾은 문제마다, 설정 화면 대신 카드 두 장(지금 규칙 / 바꿀 규칙)으로 고친다.
// 여기에 없는 문제는 설정 화면을 그대로 보여 준다. 글은 번역 열쇠다.
export type QuickFix = {
  now: string;
  better: string;
  apply: (c: Config, f?: Finding) => Config;
};
export const quickFixes: Record<string, QuickFix> = {
  "quiz-score-once": {
    now: "누를 때마다 점수 올리기",
    better: "한 문제에 한 번만 점수 올리기",
    apply: (c) => (c.kind === "quiz" ? { ...c, scoring: "once" } : c),
  },
  "quiz-reset": {
    now: "다시 시작해도 점수 그대로 두기",
    better: "다시 시작하면 0점으로 돌리기",
    apply: (c) => (c.kind === "quiz" ? { ...c, resetScore: true } : c),
  },
  "timer-end": {
    now: "0초가 돼도 아무 말 안 하기",
    better: "0초가 되면 끝났다고 알려 주기",
    apply: (c) => (c.kind === "timer" ? { ...c, showEnd: true } : c),
  },
  "pattern-wrap": {
    now: "판 끝에서 반대쪽으로 넘어가기",
    better: "판 끝에서 멈추기",
    apply: (c) => (c.kind === "pattern" ? { ...c, edge: "stop" } : c),
  },
  "rule-shadowed": {
    now: "넓은 조건을 먼저 확인하기",
    better: "좁은 조건을 먼저 확인하기",
    apply: (c) =>
      c.kind === "rule" ? { ...c, rules: narrowFirst(c.rules) } : c,
  },
  "sort-shadowed": {
    now: "넓은 조건의 바구니를 먼저 확인하기",
    better: "좁은 조건의 바구니를 먼저 확인하기",
    apply: (c) => (c.kind === "sort" ? { ...c, bins: narrowFirst(c.bins) } : c),
  },
  "loop-extra": {
    now: "정한 횟수보다 한 번 더 반복하기",
    better: "정한 횟수만큼만 반복하기",
    apply: (c) => (c.kind === "loop" ? { ...c, count: "exact" } : c),
  },
  "loop-never": {
    now: "값이 딱 그 숫자와 같을 때만 멈추기",
    better: "값이 그 숫자를 넘어가면 멈추기",
    apply: (c) =>
      c.kind === "loop" && c.until
        ? {
            ...c,
            until: { ...c.until, when: c.change < 0 ? "lte" : "gte" },
          }
        : c,
  },
  "list-duplicate": {
    now: "이미 있는 낱말도 또 넣기",
    better: "이미 있는 낱말은 넣지 않기",
    apply: (c) => (c.kind === "list" ? { ...c, duplicate: "block" } : c),
  },
  // 어느 길로 가도 같은 곳이 나올 때: 같은 곳으로 가는 두 선택 가운데 뒤의 것을 갈 수 없던 결말로 잇는다.
  "story-unreachable": {
    now: "두 길 모두 같은 곳으로 가기",
    better: "한 길은 「{scene}」으로 가기",
    apply: (c) => {
      if (c.kind !== "story") return c;
      const seen = reachable(c);
      const lost = c.intendedEndings.find((id) => !seen.has(id));
      const at = c.scenes.find(
        (s) =>
          seen.has(s.id) &&
          s.choices.some((ch, i) =>
            s.choices.some((other, k) => k < i && other.to === ch.to),
          ),
      );
      if (!lost || !at) return c;
      const i = at.choices.findIndex((ch, n) =>
        at.choices.some((other, k) => k < n && other.to === ch.to),
      );
      return {
        ...c,
        scenes: c.scenes.map((s) =>
          s === at
            ? {
                ...s,
                choices: s.choices.map((ch, n) =>
                  n === i ? { ...ch, to: lost } : ch,
                ),
              }
            : s,
        ),
      };
    },
  },
  // 덜 그린 그림: 맞춤 힌트가 알려 준 명령(가장 가까운 빠진 칸까지)을 끝에 더한다.
  "pattern-missing": {
    now: "여기서 그리기 끝내기",
    better: "「{dir} {k}칸」 명령 더하기",
    apply: (c, f) => {
      const dir = (Object.keys(dirNames) as Direction[]).find(
        (d) => dirNames[d] === f?.vars?.dir,
      );
      const count = Number(f?.vars?.k);
      return c.kind === "pattern" && dir && count > 0
        ? { ...c, commands: [...c.commands, { dir, count }] }
        : c;
    },
  },
};
// 막히면 멈추는 그림(조건 규칙이 꺼져 있을 때)은 명령을 더하는 대신 조건 규칙을 켠다.
export const turnFix: QuickFix = {
  now: "막히면 그 자리에서 멈추기",
  better: "막히면 오른쪽으로 돌아서 계속 가기",
  apply: (c) => (c.kind === "pattern" ? { ...c, turn: "right" } : c),
};
// 이 설정의 이 문제를 카드로 고칠 수 있으면 그 카드를 준다. 고쳐도 달라지는 것이 없으면 설정 화면에 맡긴다.
export function quickFor(c: Config, f: Finding): QuickFix | undefined {
  const quick =
    f.id === "pattern-missing" && c.kind === "pattern" && c.turn === "none"
      ? turnFix
      : quickFixes[f.id];
  if (!quick) return undefined;
  return JSON.stringify(quick.apply(c, f)) === JSON.stringify(c)
    ? undefined
    : quick;
}
