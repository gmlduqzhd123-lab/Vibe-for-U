import type { Config, ListConfig, SortConfig } from "./model";
import type { Tr } from "./engines";
import { binName, runLoop, runPattern, sortBin } from "./engines";
// 모험 모드에서 쓰는 미션별 자료: 아이 말투의 한 줄 소개와, 설정 화면 대신 고르는 ‘한 가지 바꾸기’ 카드.
// 글은 번역 열쇠다. 선생님·친구가 만든 미션에는 없으므로 그때는 미션의 목표 글과 설정 화면을 그대로 쓴다.
export const missionIntro: Record<string, string> = {
  "quiz-1": "답을 누르면 맞았는지 알려 주는 퀴즈예요.",
  "quiz-2": "문제를 맞힐 때마다 점수가 쌓여요.",
  "quiz-3": "이 퀴즈는 점수가 이상해요. 같이 찾아봐요!",
  "quiz-4": "다시 시작했는데 점수가 남아 있대요!",
  "story-1": "내가 고른 길로 이야기가 이어져요.",
  "story-2": "길이 두 개면 끝도 두 개예요.",
  "story-3": "어느 길로 가도 같은 곳이 나온대요!",
  "story-4": "친구가 읽기 쉬운 이야기로 다듬어요.",
  "timer-1": "시작을 누르면 시간이 줄어들어요.",
  "timer-2": "멈췄다가 다시 이어 갈 수 있어요.",
  "timer-3": "0초가 됐는데 아무 말이 없대요!",
  "timer-4": "처음으로 돌려서 또 쓸 수 있어요.",
  "pattern-1": "명령 차례대로 칸을 칠해요.",
  "pattern-2": "같은 명령을 되풀이하면 계단이 돼요.",
  "pattern-3": "그림이 반대쪽에서 튀어나온대요!",
  "pattern-4": "네모가 덜 그려졌어요. 빠진 곳을 찾아요!",
  "pattern-5": "벽에 막히면 그림이 멈춘대요!",
  "rule-1": "스티커 5개를 모으면 축하해 줘요.",
  "rule-2": "스티커는 0개보다 적어질 수 없어요.",
  "rule-3": "6개를 모아도 「최고예요!」가 안 나온대요!",
  "rule-4": "딱 10걸음일 때만 보물이 나와요.",
  "sort-1": "동물을 다리 수로 나눠 담아요.",
  "sort-2": "키가 120이면 놀이기구를 탈 수 있을까요?",
  "sort-3": "「다리가 많아요」 바구니가 텅 비었대요!",
  "sort-4": "가볍지도 무겁지도 않으면 어디로 갈까요?",
  "sort-5": "다리가 6개이고 날개도 있어야 해요.",
  "sort-6": "덥거나 먼지가 많으면 실내에서 해요.",
  "loop-1": "매일 500원씩 일주일 동안 모아요.",
  "loop-2": "이미 읽은 쪽에서 이어서 세어요.",
  "loop-3": "줄넘기를 한 세트 더 했대요!",
  "loop-4": "사탕을 나눠 주면 점점 줄어들어요.",
  "loop-5": "3000원이 모이면 그만 모아요.",
  "loop-6": "물통이 넘치는데 멈추지 않는대요!",
  "loop-7": "5일째마다 스티커를 더 받아요.",
  "list-1": "소풍 준비물을 차례로 적어요.",
  "list-2": "작은 가방에는 세 개만 들어가요.",
  "list-3": "출석부에 같은 이름이 두 번 있대요!",
  "list-4": "먼저 줄 선 모둠이 먼저 받아요.",
  "list-5": "한 번에 여러 낱말을 넣어요.",
  "list-6": "찾는 이름이 몇 번째에 있을까요?",
  "list-7": "줄을 거꾸로 세워 봐요.",
};
// 바꾼 설정에 맞춰 ‘되어야 할 모습’도 함께 맞춘다(그림의 목표 칸, 카드가 갈 바구니, 반복이 끝난 값).
// 카드로 해 보는 실험이 ‘목표와 달라요’ 문제로 바뀌지 않게 하려는 것이다.
export function settle(c: Config): Config {
  if (c.kind === "pattern") return { ...c, target: runPattern(c).painted };
  if (c.kind === "sort")
    return {
      ...c,
      cards: c.cards.map((card) => ({
        ...card,
        expect: binName(c, sortBin(c, card)),
      })),
    };
  if (c.kind === "loop") return { ...c, goal: runLoop(c).value };
  return c;
}
export type Tweak = {
  label: string;
  vars?: Record<string, string | number>;
  // t는 설정 안에 들어갈 글(안내 문구 등)을 화면 언어로 넣을 때 쓴다.
  apply: (c: Config, t: Tr) => Config;
};
const set =
  <K extends Config["kind"]>(
    kind: K,
    fn: (c: Extract<Config, { kind: K }>, t: Tr) => Config,
  ) =>
  (c: Config, t: Tr) =>
    c.kind === kind ? settle(fn(c as Extract<Config, { kind: K }>, t)) : c;
const seconds = (n: number): Tweak => ({
  label: "시간을 {n}초로 바꾸기",
  vars: { n },
  apply: set("timer", (c) => ({ ...c, seconds: n })),
});
const endMessage: Tweak = {
  label: "끝 문구를 「끝! 수고했어요.」로 바꾸기",
  apply: set("timer", (c, t) => ({ ...c, endMessage: t("끝! 수고했어요.") })),
};
const choiceLabel = (i: number, label: string, text: string): Tweak => ({
  label,
  apply: set("story", (c, t) => ({
    ...c,
    scenes: c.scenes.map((s) =>
      s.id === c.start
        ? {
            ...s,
            choices: s.choices.map((ch, k) =>
              k === i ? { ...ch, label: t(text) } : ch,
            ),
          }
        : s,
    ),
  })),
});
// 장면 글 끝에 한 문장을 붙인다(이미 붙였으면 그대로).
const sceneNote = (id: string, label: string, text: string): Tweak => ({
  label,
  apply: set("story", (c, t) => ({
    ...c,
    scenes: c.scenes.map((s) =>
      s.id === id && !s.text.endsWith(t(text))
        ? { ...s, text: `${s.text} ${t(text)}` }
        : s,
    ),
  })),
});
const repeat = (n: number): Tweak => ({
  label: "반복을 {n}번으로 바꾸기",
  vars: { n },
  apply: set("pattern", (c) => ({ ...c, repeat: n })),
});
const loop = (
  label: string,
  n: number,
  fn: (c: Extract<Config, { kind: "loop" }>) => Config,
): Tweak => ({ label, vars: { n }, apply: set("loop", fn) });
const max = (n: number): Tweak => ({
  label: "가장 많은 개수를 {n}개로 바꾸기",
  vars: { n },
  apply: set("list", (c) => ({ ...c, max: n })),
});
const removeFrom = (from: ListConfig["remove"]): Tweak => ({
  label: from === "first" ? "맨 앞에서 꺼내기" : "맨 뒤에서 꺼내기",
  apply: set("list", (c) => ({ ...c, remove: from })),
});
const addWord = (word: string): Tweak => ({
  label: `낱말 「${word}」 더하기`,
  apply: set("list", (c, t) =>
    c.items.includes(t(word))
      ? c
      : {
          ...c,
          items: [...c.items, t(word)],
          max: Math.max(c.max, c.items.length + 1),
        },
  ),
});
const joiner = (op: "and" | "or"): Tweak => ({
  label:
    op === "or"
      ? "「그리고」를 「또는」으로 바꾸기"
      : "「또는」을 「그리고」로 바꾸기",
  apply: set("sort", (c) => ({
    ...c,
    bins: c.bins.map((b) =>
      b.second ? { ...b, second: { ...b.second, op } } : b,
    ),
  })),
});
const binValue = (i: number, label: string, n: number): Tweak => ({
  label,
  vars: { n },
  apply: set("sort", (c) => ({
    ...c,
    bins: c.bins.map((b, k) => (k === i ? { ...b, value: n } : b)),
  })),
});
const addCard = (
  label: string,
  card: string,
  value: number,
  bin?: string,
): Tweak => ({
  label,
  apply: set("sort", (c, t): SortConfig => {
    if (c.cards.some((k) => k.label === t(card))) return c;
    const name = bin ? t(bin) : "";
    return {
      ...c,
      cards: [...c.cards, { label: t(card), value, expect: "" }],
      bins:
        name && !c.bins.some((b) => b.name === name)
          ? [...c.bins, { name, when: "eq", value }]
          : c.bins,
    };
  }),
});
// 버그가 없는 미션의 ‘고쳐 보기’: 설정 화면 대신 한 가지를 바꾸는 카드. 더 바꾸고 싶으면 설정을 펼친다.
export const tweaks: Record<string, Tweak[]> = {
  "quiz-1": [
    {
      label: "정답 안내를 「딩동댕! 맞았어요.」로 바꾸기",
      apply: set("quiz", (c, t) => ({
        ...c,
        correctFeedback: t("딩동댕! 맞았어요."),
      })),
    },
    {
      label: "오답 안내를 「괜찮아요, 한 번 더!」로 바꾸기",
      apply: set("quiz", (c, t) => ({
        ...c,
        wrongFeedback: t("괜찮아요, 한 번 더!"),
      })),
    },
  ],
  "quiz-2": [2, 3].map((n) => ({
    label: "문제당 점수를 {n}점으로 바꾸기",
    vars: { n },
    apply: set("quiz", (c) => ({ ...c, points: n })),
  })),
  "story-1": [
    choiceLabel(
      0,
      "첫째 선택지를 「큰 나무 아래로」로 바꾸기",
      "큰 나무 아래로",
    ),
    choiceLabel(1, "둘째 선택지를 「꽃길 쪽으로」로 바꾸기", "꽃길 쪽으로"),
  ],
  "story-2": [
    sceneNote(
      "tree",
      "나무 도서관 결말에 「또 놀러 올게요!」 붙이기",
      "또 놀러 올게요!",
    ),
    sceneNote(
      "sun",
      "햇살 정원 결말에 「꽃이 활짝 피었어요.」 붙이기",
      "꽃이 활짝 피었어요.",
    ),
  ],
  "story-4": [
    sceneNote(
      "start",
      "갈림길 설명에 「천천히 골라도 돼요.」 붙이기",
      "천천히 골라도 돼요.",
    ),
    choiceLabel(
      0,
      "첫째 선택지를 「큰 나무 아래로」로 바꾸기",
      "큰 나무 아래로",
    ),
  ],
  "timer-1": [seconds(10), seconds(5)],
  "timer-2": [seconds(20), endMessage],
  "timer-4": [seconds(3), endMessage],
  "pattern-1": [
    {
      label: "두 명령의 순서 바꾸기",
      apply: set("pattern", (c) => ({
        ...c,
        commands: [...c.commands].reverse(),
      })),
    },
    repeat(2),
  ],
  "pattern-2": [repeat(4), repeat(2)],
  "rule-1": [
    {
      label: "축하 문구를 「우리 반 최고!」로 바꾸기",
      apply: set("rule", (c, t) => ({
        ...c,
        rules: c.rules.map((r, i) =>
          i === 0 ? { ...r, message: t("우리 반 최고!") } : r,
        ),
      })),
    },
    {
      label: "3개만 모아도 축하하기",
      apply: set("rule", (c) => ({
        ...c,
        rules: c.rules.map((r, i) => (i === 0 ? { ...r, value: 3 } : r)),
      })),
    },
  ],
  "rule-2": [
    {
      label: "0 아래로 내려가도 되게 하기",
      apply: set("rule", (c) => ({ ...c, floor: null })),
    },
    {
      label: "0 아래로 못 내려가게 하기",
      apply: set("rule", (c) => ({ ...c, floor: 0 })),
    },
  ],
  "rule-4": [
    {
      label: "10걸음 이상이면 보물 문구 보여 주기",
      apply: set("rule", (c) => ({
        ...c,
        rules: c.rules.map((r, i) => (i === 0 ? { ...r, when: "gte" } : r)),
      })),
    },
    {
      label: "딱 10걸음일 때만 보물 문구 보여 주기",
      apply: set("rule", (c) => ({
        ...c,
        rules: c.rules.map((r, i) => (i === 0 ? { ...r, when: "eq" } : r)),
      })),
    },
  ],
  "sort-1": [
    addCard(
      "개미 카드와 「여섯 발 동물」 바구니 더하기",
      "개미",
      6,
      "여섯 발 동물",
    ),
    addCard("거미 카드 더하기", "거미", 8),
  ],
  "sort-2": [
    binValue(0, "기준을 {n} 이상으로 바꾸기", 121),
    binValue(0, "기준을 {n} 이상으로 바꾸기", 120),
  ],
  "sort-4": [
    binValue(1, "가벼운 기준을 {n}g 이하로 바꾸기", 200),
    binValue(0, "무거운 기준을 {n}g 이상으로 바꾸기", 500),
  ],
  "sort-5": [2, 4].map((n) => ({
    label: "날개가 {n}개 이상이어야 나는 곤충으로 하기",
    vars: { n },
    apply: set("sort", (c) => ({
      ...c,
      bins: c.bins.map((b) =>
        b.second ? { ...b, second: { ...b.second, value: n } } : b,
      ),
    })),
  })),
  "sort-6": [joiner("and"), joiner("or")],
  "loop-1": [700, 1000].map((n) =>
    loop("하루에 {n}원씩 저금하기", n, (c) => ({ ...c, change: n })),
  ),
  "loop-2": [0, 50].map((n) =>
    loop("처음 값을 {n}으로 바꾸기", n, (c) => ({ ...c, start: n })),
  ),
  "loop-4": [
    loop("친구를 {n}명으로 바꾸기", 5, (c) => ({ ...c, times: 5 })),
    loop("사탕을 {n}개로 바꾸기", 30, (c) => ({ ...c, start: 30 })),
  ],
  "loop-5": [
    loop("{n}원이 모이면 멈추기", 5000, (c) => ({
      ...c,
      until: { when: "gte", value: 5000 },
    })),
    loop("일주일에 {n}원씩 모으기", 1000, (c) => ({ ...c, change: 1000 })),
  ],
  "loop-7": [
    loop("{n}일째마다 보너스 받기", 3, (c) => ({
      ...c,
      bonus: { every: 3, change: c.bonus?.change ?? 3 },
    })),
    loop("보너스를 {n}개로 바꾸기", 5, (c) => ({
      ...c,
      bonus: { every: c.bonus?.every ?? 5, change: 5 },
    })),
  ],
  "list-1": [addWord("간식"), max(4)],
  "list-2": [
    max(4),
    {
      label: "가득 찼을 때 문구를 「가방이 꽉 찼어요!」로 바꾸기",
      apply: set("list", (c, t) => ({
        ...c,
        fullMessage: t("가방이 꽉 찼어요!"),
      })),
    },
  ],
  "list-4": [removeFrom("last"), removeFrom("first")],
  "list-5": [max(6), max(5)],
  "list-6": [addWord("별"), removeFrom("first")],
  "list-7": [removeFrom("last"), removeFrom("first")],
};
// 첫 모험을 끝까지 했다는 표시(스티커 판에 붙인다). 건너뛴 것과 구별하려고 따로 둔다.
const STICKER = "ttukttak-vibe:helloSticker";
export const helloSticker = () => {
  try {
    return localStorage.getItem(STICKER) === '"done"';
  } catch {
    return false;
  }
};
export const markHelloSticker = () => {
  try {
    localStorage.setItem(STICKER, '"done"');
  } catch {
    // 기억하지 못하면 스티커 판에 보이지 않을 뿐이다.
  }
};
