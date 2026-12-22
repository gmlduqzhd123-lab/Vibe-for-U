export type Kind =
  "quiz" | "story" | "timer" | "pattern" | "rule" | "sort" | "loop" | "list";
export const kinds: Kind[] = [
  "quiz",
  "story",
  "timer",
  "pattern",
  "rule",
  "sort",
  "loop",
  "list",
];
// easy: 3~4학년용. 어린이 모드 안내에 낱말 블록·읽어 주기·큰 글씨를 더한다.
export type Mode = "child" | "adult" | "easy";
export const modes: Mode[] = ["child", "easy", "adult"];
export type Question = {
  id: string;
  text: string;
  choices: string[];
  correct: number;
};
export type Scene = {
  id: string;
  title: string;
  text: string;
  ending: boolean;
  choices: { label: string; to: string }[];
};
export type QuizConfig = {
  kind: "quiz";
  questions: Question[];
  scoring: "once" | "attempt";
  points: number;
  correctFeedback: string;
  wrongFeedback: string;
  resetScore: boolean;
};
export type StoryConfig = {
  kind: "story";
  start: string;
  scenes: Scene[];
  intendedEndings: string[];
};
export type TimerConfig = {
  kind: "timer";
  seconds: number;
  endMessage: string;
  showEnd: boolean;
};
export type Direction = "right" | "down" | "left" | "up";
// 칸 판에서 명령 묶음을 반복해 그림을 그린다. 시작은 왼쪽 위 칸(0,0)이다.
export type PatternConfig = {
  kind: "pattern";
  size: number;
  repeat: number;
  commands: { dir: Direction; count: number }[];
  edge: "stop" | "wrap";
  // 조건 규칙: "right"이면 다음 칸이 판 밖이거나 이미 칠한 칸일 때 오른쪽으로 돈다. 없으면 조건 없음.
  turn?: "none" | "right";
  target: string[];
};
// 만약 규칙 앱: 버튼을 누르면 앱이 기억하는 값이 바뀌고, 위에서부터 처음 맞는 조건의 문구를 보여 준다.
export type RuleCondition = "gte" | "lte" | "eq";
export type RuleConfig = {
  kind: "rule";
  // 앱이 기억하는 값의 이름(예: 점수, 걸음 수)과 처음 값
  variable: string;
  start: number;
  // 값이 이보다 작아지지 않게 막는다(없으면 null).
  floor: number | null;
  buttons: { label: string; change: number }[];
  rules: { when: RuleCondition; value: number; message: string }[];
  // 어떤 조건에도 맞지 않을 때 보여 줄 문구
  otherwise: string;
};
// 분류 앱: 카드마다 특징 값(예: 다리 수)이 있고, 위에서부터 처음 맞는 바구니 조건에 카드를 넣는다.
// 어떤 조건에도 맞지 않는 카드는 나머지 바구니로 간다. expect는 카드가 들어가야 할 바구니 이름이다.
// 둘째 특징(property2)을 정하면 카드마다 둘째 값(value2)이 생기고, 바구니 조건에
// "그리고"·"또는"으로 둘째 조건(second)을 붙일 수 있다. 없으면 특징 하나로만 나눈다.
export type SortCard = {
  label: string;
  value: number;
  value2?: number;
  expect: string;
};
export type SortBin = {
  name: string;
  when: RuleCondition;
  value: number;
  second?: { op: "and" | "or"; when: RuleCondition; value: number };
};
export type SortConfig = {
  kind: "sort";
  property: string;
  property2?: string;
  cards: SortCard[];
  bins: SortBin[];
  otherwise: string;
};
// 반복 계산기: 처음 값에서 시작해 같은 만큼 바꾸는 일을 정한 횟수만큼 되풀이한다(예: 매일 500원씩 7일 저금).
// count가 "extra"이면 정한 횟수보다 한 번 더 돈다(학습용 오류). goal은 반복이 끝났을 때 되어야 할 값이다.
// until을 정하면 값이 그 조건에 맞는 순간 멈춘다(조건 반복). 이때 times는 넘지 않을 가장 많은 횟수다.
export type LoopConfig = {
  kind: "loop";
  variable: string;
  round: string;
  start: number;
  change: number;
  times: number;
  count: "exact" | "extra";
  goal: number;
  doneMessage: string;
  until?: { when: RuleCondition; value: number };
  // 반복 안의 조건: 반복 횟수가 every의 배수일 때마다 값을 change만큼 더 바꾼다(예: 5일째마다 보너스 3개).
  bonus?: { every: number; change: number };
};
// 목록 앱: 낱말 버튼을 누르면 목록 맨 뒤에 차례로 들어간다. 목록은 순서와 개수를 기억한다.
// duplicate가 "allow"이면 이미 있는 낱말도 또 들어간다(학습용 오류). max는 담을 수 있는 가장 많은 개수,
// remove는 '하나 빼기'가 꺼내는 곳(맨 앞 = 먼저 넣은 것, 맨 뒤 = 나중에 넣은 것)이다.
export type ListConfig = {
  kind: "list";
  name: string;
  items: string[];
  duplicate: "block" | "allow";
  max: number;
  remove: "first" | "last";
  fullMessage: string;
};
export type Config =
  | LoopConfig
  | ListConfig
  | QuizConfig
  | StoryConfig
  | TimerConfig
  | PatternConfig
  | RuleConfig
  | SortConfig;
export type Check = {
  id: string;
  label: string;
  expected: string;
  actual: string;
  source: "auto" | "self" | "peer";
  status: "pass" | "fail" | "pending";
  revision: string;
  at: string;
};
export type PromiseData = {
  audience: string;
  problem: string;
  features: string;
  done: string;
  input: string;
  exceptions: string;
};
export type AIData = {
  tool: string;
  help: string;
  observation: string;
  expected: string;
  criteria: string;
  result: "unobserved" | "pass" | "revise";
  revisionPrompt: string;
};
export type PairLog = {
  a: string;
  b: string;
  swaps: { at: string; driver: "a" | "b"; stage: number }[];
};
export type DebugLog = {
  suspect: string;
  experiment: string;
  result: string;
  fix: string;
};
export const debugFields = [
  [
    "suspect",
    "의심한 곳",
    "예: 점수가 두 번 오르는 것 같아요. 채점 규칙이 의심돼요.",
  ],
  ["experiment", "해 본 실험", "예: 같은 정답을 세 번 눌러 봤어요."],
  ["result", "실험 결과", "예: 3점이 됐어요. 누를 때마다 점수가 올랐어요."],
  ["fix", "고친 것", "예: 채점 규칙을 ‘문제당 한 번’으로 바꿨어요."],
] as const;
export const debugFilled = (l?: DebugLog) =>
  Boolean(l && debugFields.every(([k]) => l[k].trim()));
export const RUN_LOG_LIMIT = 20;
export type RunLog = {
  revision: string;
  at: string;
  steps: { label: string; state: string }[];
};
export type Snapshot = {
  title: string;
  config: Config;
  revision: string;
  promise: PromiseData;
  goalReviewed?: boolean;
  originalPrompt: string;
  arrangedPrompt: string;
  prediction: string;
  runRevision: string;
  // 예상이 실제와 맞았는지 학생이 표시한 것(없으면 아직 표시 전). 틀린 예상도 배움의 근거라 남긴다.
  predictionCheck?: "match" | "differ" | "";
  predictionNote?: string;
  // 학생이 증거로 남긴 실행 기록(어느 설정 판에서 무엇을 눌러 어떻게 됐는지). 최근 20개까지.
  runLog?: RunLog;
  // 버그 탐정 일지: 의심한 곳 → 해 본 실험 → 결과 → 고친 것
  debugLog?: DebugLog;
  // 짝 활동: 두 사람의 이름(별명)과 역할을 바꾼 기록
  pair?: PairLog;
  checks: Check[];
  change: {
    situation: string;
    expected: string;
    actual: string;
    behavior: string;
    keep: string;
    retest: string;
    reason: string;
  };
  reflection: string;
  help: string;
  activity: "practice" | "ai";
  ai: AIData;
};
export type Version = {
  id: string;
  label: string;
  reason: string;
  at: string;
  data: Snapshot;
};
// 교사가 과정 평가표 네 항목에 매긴 단계(0 = 아직 평가하지 않음, 1~3 = 시작·수행·설명 단계)
export type Feedback = {
  levels: number[];
  note: string;
  at: string;
};
export const SCHEMA_VERSION = 3;
export type Work = {
  schemaVersion: typeof SCHEMA_VERSION;
  id: string;
  kind: Kind;
  missionId: string;
  createdAt: string;
  updatedAt: string;
  editingLabel: string;
  draft: Snapshot;
  versions: Version[];
  feedback: Feedback | null;
  // 미션 힌트를 몇 번째까지 열어 보았는지(0 = 열지 않음)
  hintsUsed: number;
  // 달성한 도전 과제의 이름표(challenges.ts의 id). 한 번 달성하면 설정을 다시 바꿔도 남는다. 없으면 아직 달성한 것이 없다.
  challengesMet?: string[];
  // 모험 모드로 이 미션을 끝까지 했는지(스티커를 받는다). 없으면 아직이다.
  adventureDone?: boolean;
  // 학생이 과정 평가표로 스스로 매긴 단계
  selfAssessment: Feedback | null;
};
export type Mission = {
  id: string;
  kind: Kind;
  order: number;
  title: string;
  goal: string;
  guide: string;
  prediction: string;
  tests: { label: string; expected: string }[];
  task: string;
  hints: string[];
  completion: string;
  closing: string;
  learningError: boolean;
  starter: Config;
  // 예상을 글로 적기 전에 골라 볼 수 있는 보기(먼저 눌러 보는 흐름에서 쓴다). 없으면 글로만 적는다.
  choices?: string[];
  // 친구가 ‘친구에게 미션 내기’로 만든 미션이면 "friend". 없으면 선생님 미션이나 기본 미션이다.
  by?: "friend";
  // 선생님 미션의 판(고쳐서 다시 나눠 줄 때 1씩 올린다). 기본 미션에는 없다.
  version?: number;
  // 선생님 미션의 영어 글(선택). 비워 두면 영어 화면에서도 한국어 글을 보여 준다.
  en?: MissionEnglish;
};
export type MissionEnglish = {
  title: string;
  goal: string;
  prediction: string;
  task: string;
  closing: string;
  tests: { label: string; expected: string }[];
  hints: string[];
};
// 진행 순서. "plan": 활동지와 같은 1→5단계. "play": 먼저 눌러 보고(3단계) 고친 뒤(4단계) 적는다(1·2·5단계).
export type Flow = "play" | "plan";
export const flowOrder = (flow: Flow) =>
  flow === "play" ? [2, 3, 0, 1, 4] : [0, 1, 2, 3, 4];
// 먼저 눌러 보는 흐름에서 아이에게 보여 주는 세 장면(순서대로 다섯 단계가 속한 장면 이름)
export const sceneNames = ["눌러 보기", "고쳐 보기", "자랑하기"];
export const sceneOf = [2, 2, 0, 1, 2];
// 다섯 학습 단계의 이름
export const stageNames = [
  "목표 정하기",
  "요청 작성하기",
  "예상하고 실행",
  "검사하고 수정",
  "설명하고 저장",
];
export const APP_PREFIX = "ttukttak-vibe:";
export const LIMITS = {
  bytes: 2 * 1024 * 1024,
  text: 4000,
  promise: 500,
  checkText: 500,
  historyBytes: 600 * 1024,
  short: 200,
  questions: 20,
  scenes: 24,
  choices: 6,
  versions: 30,
  checks: 100,
  seconds: 3600,
  commands: 12,
  boardMin: 4,
  boardMax: 10,
  repeat: 10,
  stepCount: 20,
};
export const uid = () => crypto.randomUUID();
export const clone = <T>(value: T): T => structuredClone(value);
export const kindNames: Record<Kind, string> = {
  quiz: "퀴즈",
  story: "갈림길 이야기",
  timer: "타이머",
  pattern: "패턴 그리기",
  rule: "만약 규칙",
  sort: "분류하기",
  loop: "반복 계산기",
  list: "목록 만들기",
};
const promiseText: Record<
  Kind,
  { features: string; input: string; exceptions: string }
> = {
  quiz: {
    features: "정답을 고르고 점수와 결과 보기",
    input: "정답이라고 생각하는 선택지 누르기",
    exceptions:
      "여러 번 눌러도 문제당 한 번만 채점하고 다시 시작하면 0점으로 돌아가기",
  },
  story: {
    features: "선택에 따라 다른 결말 만나기",
    input: "이야기 속 선택지 누르기",
    exceptions: "모든 선택은 있는 장면으로 이동하고 처음으로 돌아갈 수 있기",
  },
  rule: {
    features: "버튼으로 값을 바꾸고 조건에 맞는 문구 보기",
    input: "값을 늘리거나 줄이는 버튼 누르기",
    exceptions:
      "조건은 위에서부터 처음 맞는 것 하나만 쓰고, 값이 가장 작은 값보다 작아지지 않기",
  },
  loop: {
    features: "같은 만큼 바꾸는 일을 정한 횟수만큼 되풀이해 값 쌓기",
    input: "한 번 반복이나 끝까지 반복 버튼 누르기",
    exceptions:
      "정한 횟수만큼만 반복하고 멈추며, 처음으로 누르면 처음 값에서 다시 시작하기",
  },
  list: {
    features: "낱말을 차례로 목록에 넣고 순서와 개수 보기",
    input: "낱말 버튼이나 하나 빼기 버튼 누르기",
    exceptions:
      "같은 낱말은 한 번만 넣고, 가득 차면 더 넣지 않으며, 처음으로 누르면 빈 목록이 되기",
  },
  sort: {
    features: "카드를 특징 값에 따라 알맞은 바구니에 나눠 담기",
    input: "한 장씩 넣기나 모두 넣기 버튼 누르기",
    exceptions:
      "바구니 조건은 위에서부터 처음 맞는 것 하나만 쓰고, 어떤 조건에도 맞지 않으면 나머지 바구니에 넣기",
  },
  timer: {
    features: "시간을 정하고 시작·일시정지·초기화하기",
    input: "시간을 입력하고 시작 버튼 누르기",
    exceptions: "연속 시작해도 한 번만 실행하고, 멈춘 시간부터 재개하기",
  },
  pattern: {
    features: "명령과 반복으로 판 위에 모양 그리기",
    input: "명령 순서와 반복 횟수를 정하고 그리기 버튼 누르기",
    exceptions:
      "판 가장자리에서는 멈추고, 처음으로 누르면 빈 판의 첫 칸에서 다시 그리기",
  },
};
export const now = () => new Date().toISOString();
export function arrangePrompt(data: PromiseData, mode: Mode) {
  return mode !== "adult"
    ? `사용할 사람은 ${data.audience}이에요.\n해결할 문제: ${data.problem}\n누르거나 입력할 것: ${data.input}\n필요한 기능: ${data.features}\n다시 누르거나 처음으로 돌아갈 때: ${data.exceptions}\n완성이라고 할 수 있는 조건: ${data.done}`
    : `목적: ${data.problem}\n사용자: ${data.audience}\n입력: ${data.input}\n기능과 결과: ${data.features}\n예외 상황: ${data.exceptions}\n완료 조건: ${data.done}`;
}
// t를 넘기면 화면 언어로 항목 이름을 쓴다.
export function correctionPrompt(
  c: Snapshot["change"],
  t: (text: string) => string = (x) => x,
) {
  return [
    [t("발생 상황"), c.situation],
    [t("기대한 결과"), c.expected],
    [t("실제 결과"), c.actual],
    [t("바꾸려는 동작"), c.behavior],
    [t("유지할 동작"), c.keep],
    [t("수정 후 검사"), c.retest],
    [t("수정 이유"), c.reason],
  ]
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
}
// 미션을 끝냈는지: 모험 모드로 끝까지 했거나 공작소에서 다섯 단계를 모두 기록했다.
export const workFinished = (w: Work) =>
  Boolean(w.adventureDone) || stageDone(w.draft).every(Boolean);
// 미션의 진행 상태: 끝낸 작품이 있으면 완료, 작품이 있으면 진행 중.
export type MissionState = "new" | "doing" | "done";
export function missionState(id: string, works: Work[]): MissionState {
  const attempts = works.filter((w) => w.missionId === id);
  return attempts.some(workFinished)
    ? "done"
    : attempts.length
      ? "doing"
      : "new";
}
export function stageDone(d: Snapshot) {
  const current = d.checks.filter((c) => c.revision === d.revision);
  return [
    Object.values(d.promise).every((x) => x.trim()) && d.goalReviewed !== false,
    Boolean(d.originalPrompt.trim() && d.arrangedPrompt.trim()),
    Boolean(d.prediction.trim() && d.runRevision === d.revision),
    current.some(
      (c) =>
        c.source !== "auto" &&
        c.actual.trim() &&
        c.expected.trim() &&
        c.label.trim(),
    ) &&
      current.every((c) => c.status === "pass") &&
      Boolean(d.change.reason.trim()),
    Boolean(d.reflection.trim() && d.help.trim()),
  ];
}
export function aiStatus(ai: AIData) {
  return ai.tool.trim() &&
    ai.observation.trim() &&
    ai.criteria.trim() &&
    ai.expected.trim() &&
    ai.result !== "unobserved"
    ? "관찰 기록 있음"
    : "실제 결과 미기록";
}
// 조건을 좁은 것부터 놓는다: 같으면 → 큰 값 이상 → 작은 값 이하. 앞 조건이 뒤 조건을 가리지 않게 한다.
export function narrowFirst<T extends { when: RuleCondition; value: number }>(
  list: T[],
): T[] {
  const rank = (r: T) =>
    r.when === "eq" ? [0, 0] : r.when === "gte" ? [1, -r.value] : [2, r.value];
  return [...list].sort((a, b) => {
    const [x, y] = [rank(a), rank(b)];
    return x[0] - y[0] || x[1] - y[1];
  });
}
export function makeWork(mission: Mission, normal = false): Work {
  const config = clone(mission.starter);
  if (normal) {
    if (config.kind === "quiz") {
      config.scoring = "once";
      config.resetScore = true;
    }
    if (config.kind === "timer") config.showEnd = true;
    if (config.kind === "pattern") config.edge = "stop";
    // 정상 규칙: 좁은 조건(같으면 → 큰 값 이상 → 작은 값 이하)을 먼저 확인한다.
    if (config.kind === "rule") config.rules = narrowFirst(config.rules);
    if (config.kind === "sort") config.bins = narrowFirst(config.bins);
    if (config.kind === "loop") {
      config.count = "exact";
      // 정상 규칙: 값이 건너뛸 수 있는 ‘같으면’ 대신 ‘이상·이하이면’으로 멈춘다.
      if (config.until?.when === "eq")
        config.until.when = config.change < 0 ? "lte" : "gte";
    }
    if (config.kind === "list") config.duplicate = "block";
    if (config.kind === "story") {
      const start = config.scenes.find((s) => s.id === config.start)!;
      if (start.choices[1]) start.choices[1].to = "sun";
    }
  }
  const stamp = now();
  const draft: Snapshot = {
    title: normal ? `나의 ${kindNames[mission.kind]}` : mission.title,
    goalReviewed: false,
    config,
    revision: uid(),
    promise: {
      audience: "우리 반 친구",
      problem: mission.goal,
      features: promiseText[mission.kind].features,
      done: mission.tests.map((t) => t.expected).join(" / "),
      input: promiseText[mission.kind].input,
      exceptions: promiseText[mission.kind].exceptions,
    },
    originalPrompt: "",
    arrangedPrompt: "",
    prediction: "",
    runRevision: "",
    checks: [],
    change: {
      situation: "",
      expected: "",
      actual: "",
      behavior: "",
      keep: "",
      retest: "",
      reason: "",
    },
    reflection: "",
    help: "",
    activity: "practice",
    ai: {
      tool: "",
      help: "",
      observation: "",
      expected: "",
      criteria: "",
      result: "unobserved",
      revisionPrompt: "",
    },
  };
  return {
    schemaVersion: SCHEMA_VERSION,
    id: uid(),
    kind: mission.kind,
    missionId: mission.id,
    createdAt: stamp,
    updatedAt: stamp,
    editingLabel: "시작 작품 · 현재 편집본",
    draft,
    versions: [
      {
        id: uid(),
        label: "시작 작품",
        reason: "미션의 시작 설정",
        at: stamp,
        data: clone(draft),
      },
    ],
    feedback: null,
    hintsUsed: 0,
    selfAssessment: null,
  };
}
