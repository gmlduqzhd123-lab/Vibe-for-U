import { useEffect, useRef, useState } from "react";
import { AdventureShell, Cards } from "./AdventureShell";
import { Preview } from "./Preview";
import { Settings } from "./Settings";
import { configSummary, updateConfig, updatePrediction } from "./learning";
import { diagnose } from "./diagnose";
import { autoChecks } from "./engines";
import { quickFor } from "./quickFix";
import { missionIntro, tweaks } from "./adventureData";
import { missions } from "./data";
import { kinds, now, uid } from "./model";
import type { Mission, Snapshot, Work } from "./model";
import { localizeMission } from "./missionText";
import { Icon } from "./ui";
import { useLang, useT } from "./i18n";
// 모험 모드: 미션 하나를 한 화면에 한 가지씩, 글을 쓰지 않고 고르기만으로 끝까지 간다.
// 예상하기 → 눌러 보기 → 비교하기 → 고치기 → 다시 확인 → 까닭 → 설명 → 도움 → 스티커.
// 고른 것은 공작소와 같은 기록(예상·실행, 검사·수정, 설명)으로 남는다. 목표·요청 글은 공작소에서 적는다.
export const genericGuesses = [
  "생각한 대로 잘 움직일 것 같아요.",
  "어딘가 이상하게 움직일 것 같아요.",
];
// 까닭 카드와, 고른 까닭에 길잡이가 해 주는 한마디. 버그를 고친 미션과 한 가지를 바꿔 본 미션의 까닭이 다르다.
export const fixReasons: [string, string][] = [
  [
    "처음 정한 약속과 다르게 움직여서 고쳤어요.",
    "약속대로 움직이게 고쳤군요. 멋져요!",
  ],
  [
    "쓰는 사람이 헷갈리지 않게 하려고 고쳤어요.",
    "쓰는 사람을 먼저 생각했군요!",
  ],
  [
    "잘 모르겠지만 고치니 잘 움직였어요.",
    "괜찮아요. 고치고 확인한 것도 큰일이에요.",
  ],
];
export const changeReasons: [string, string][] = [
  ["더 재미있게 만들고 싶어서 바꿨어요.", "재미가 더해졌겠어요!"],
  ["쓰는 사람이 알기 쉽게 하려고 바꿨어요.", "쓰는 사람을 먼저 생각했군요!"],
  ["어떻게 달라지는지 궁금해서 바꿨어요.", "궁금한 건 해 보는 게 최고예요!"],
];
export const helpChoices: [string, string][] = [
  ["혼자서 했어요.", "혼자 해냈군요!"],
  ["친구가 도와줬어요.", "도와준 친구에게 고맙다고 해요."],
  ["선생님이나 어른이 도와줬어요.", "도와주신 분께 고맙다고 해요."],
];
const TOTAL = 10;
export function Adventure({
  work: w,
  mission: m,
  edit,
  updateWork,
  go,
  start,
}: {
  work: Work;
  mission: Mission;
  edit: (fn: (d: Snapshot) => Snapshot, track?: boolean) => void;
  updateWork: (patch: Partial<Work>) => void;
  go: (path: string) => void;
  // 다음 모험을 바로 시작한다.
  start: (mission: Mission) => void;
}) {
  const t = useT();
  const lang = useLang();
  const d = w.draft;
  const [at, setAt] = useState(w.adventureDone ? TOTAL - 1 : 0);
  const [hint, setHint] = useState(false);
  // 버그가 없는 미션에서 ‘더 바꾸기’를 누르면 설정을 펼친다.
  const [more, setMore] = useState(false);
  const [changed, setChanged] = useState("");
  const [note, setNote] = useState("");
  const [nudge, setNudge] = useState(false);
  useEffect(() => {
    setNudge(false);
    const id = setTimeout(() => setNudge(true), 6000);
    return () => clearTimeout(id);
  }, [at, d.prediction, d.revision]);
  // say는 다음 화면에서 길잡이가 먼저 해 주는 한마디(고른 것에 대한 반응)다.
  const to = (n: number, say = "") => {
    setNote(say);
    setHint(false);
    setAt(n);
  };
  // 눌러 본 뒤에 나오는 카드가 화면 아래에 있으면 보이는 곳으로 데려온다.
  const after = useRef<HTMLDivElement>(null);
  const findings = diagnose(d.config);
  const finding = findings[0];
  const quick = finding ? quickFor(d.config, finding) : undefined;
  // 방향 이름처럼 문제에 딸린 낱말도 화면 언어로 보여 준다.
  const vars =
    finding?.vars && typeof finding.vars.dir === "string"
      ? { ...finding.vars, dir: t(finding.vars.dir) }
      : finding?.vars;
  const options = tweaks[m.id] ?? [];
  // 까닭 카드는 작품마다 차례를 달리해, 늘 첫 카드만 누르는 버릇이 답이 되지 않게 한다.
  const turn = [...w.id].reduce((n, ch) => n + ch.charCodeAt(0), 0);
  const rotate = <T,>(list: T[]) =>
    list.map((_, i) => list[(i + turn) % list.length]);
  // 처음 작품에 문제가 있었는지(버그 찾기 미션인지)에 따라 고치기 장면의 말이 달라진다.
  const hadBug = diagnose(w.versions[0]?.data.config ?? d.config).length > 0;
  const ran = Boolean(d.prediction.trim()) && d.runRevision === d.revision;
  useEffect(() => {
    if (at === 5 && ran)
      after.current?.scrollIntoView({ block: "end", behavior: "smooth" });
  }, [at, ran]);
  const reasons = rotate(hadBug ? fixReasons : changeReasons);
  const guesses = (m.choices ?? genericGuesses).map((x) => t(x));
  const app = (
    <div className="adventure-app">
      <Preview
        key={`${w.id}:${d.revision}:${at}`}
        config={d.config}
        onRun={() => {
          if (d.prediction.trim() && d.runRevision !== d.revision)
            edit((x) => ({ ...x, runRevision: x.revision }), false);
        }}
      />
    </div>
  );
  // 다시 확인한 결과를 검사 기록으로 남긴다: 자동 검사(이번 설정)와 직접 확인 한 장.
  const recordChecks = () =>
    edit((x) => ({
      ...x,
      checks: [
        ...x.checks.filter((c) => c.revision !== x.revision),
        ...autoChecks(x.config, x.revision, t),
        {
          id: uid(),
          label: m.tests[0].label,
          expected: m.tests[0].expected,
          actual: t("다시 눌러 보니 기대한 대로 움직였어요."),
          source: "self" as const,
          status: "pass" as const,
          revision: x.revision,
          at: now(),
        },
      ],
    }));
  const nextMission =
    missions.find((x) => x.kind === m.kind && x.order === m.order + 1) ??
    missions.find(
      (x) => x.order === 1 && kinds.indexOf(x.kind) > kinds.indexOf(m.kind),
    );
  const summary = configSummary(d.config, t).slice(0, 3);
  const exit = {
    label: t("공작소에서 하기"),
    onClick: () => go(`work/${w.id}/2`),
  };
  const shell = (
    say: string,
    body: React.ReactNode,
    next?: { label: string; onClick: () => void; disabled?: boolean },
    mood: "calm" | "curious" | "happy" = "calm",
  ) => (
    <AdventureShell
      at={at}
      total={TOTAL}
      say={note || say}
      mood={mood}
      cheer={at === TOTAL - 1}
      exit={exit}
      back={at > 0 && at < TOTAL - 1 ? () => to(at - 1) : undefined}
      next={next}
    >
      {body}
    </AdventureShell>
  );
  if (at === 0)
    return shell(
      missionIntro[m.id] ? t(missionIntro[m.id]) : m.goal,
      <p className="adventure-kind">
        <Icon name={m.kind} size={56} />
        <b>{m.title}</b>
      </p>,
      { label: t("시작!"), onClick: () => to(1) },
    );
  if (at === 1)
    return shell(
      m.prediction,
      <Cards
        label={t("예상 고르기")}
        items={guesses}
        picked={d.prediction}
        nudge={nudge && !d.prediction ? 0 : -1}
        onPick={(item) => {
          edit((x) => updatePrediction(x, item));
          to(2);
        }}
      />,
      d.prediction.trim()
        ? { label: t("이 예상으로 할래요"), onClick: () => to(2) }
        : undefined,
      "curious",
    );
  if (at === 2)
    return shell(
      t("이제 직접 눌러 봐요! 다 눌러 봤으면 아래 버튼을 눌러요."),
      app,
      { label: t("다 눌러 봤어요"), onClick: () => to(3), disabled: !ran },
      "curious",
    );
  if (at === 3)
    return shell(
      t("내 예상은 「{guess}」였어요. 눌러 보니 어땠나요?", {
        guess: d.prediction,
      }),
      <Cards
        label={t("예상과 비교하기")}
        items={[t("예상대로였어요"), t("예상과 달랐어요")]}
        picked={
          d.predictionCheck === "match"
            ? t("예상대로였어요")
            : d.predictionCheck === "differ"
              ? t("예상과 달랐어요")
              : undefined
        }
        onPick={(_, i) => {
          edit((x) => ({
            ...x,
            predictionCheck: i === 0 ? "match" : "differ",
          }));
          to(4);
        }}
      />,
    );
  if (at === 4) {
    const fixedNow = hadBug && !finding;
    return shell(
      finding
        ? `${t(finding.problem, finding.vars)} ${t(quick ? "어느 쪽으로 고칠까요?" : "설정에서 고쳐 볼까요?")}`
        : fixedNow
          ? t("고쳐졌어요! 이제 다시 눌러서 확인해 봐요.")
          : options.length && !more
            ? t("한 가지를 바꿔 볼까요? 하나를 골라요.")
            : m.task,
      finding && quick ? (
        <Cards
          label={t("규칙 고르기")}
          items={[t(quick.now, vars), t(quick.better, vars)]}
          nudge={nudge ? 1 : -1}
          onPick={(_, i) => {
            if (i === 0)
              return setNote(t("그건 지금 규칙이에요. 다른 쪽을 골라 볼래요?"));
            setNote("");
            edit((x) => updateConfig(x, quick.apply(x.config, finding)));
          }}
        />
      ) : fixedNow ? null : !finding && options.length && !more ? (
        <>
          <Cards
            label={t("바꿀 것 고르기")}
            items={options.map((o) => t(o.label, o.vars))}
            picked={changed}
            nudge={nudge && !changed ? 0 : -1}
            onPick={(item, i) => {
              setChanged(item);
              setNote(t("바꿨어요! 다시 눌러서 달라진 것을 확인해 봐요."));
              edit((x) => updateConfig(x, options[i].apply(x.config, t)));
            }}
          />
          <p className="adventure-hint">
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setNote("");
                setMore(true);
              }}
            >
              {t("설정을 열어 더 바꾸기")}
            </button>
          </p>
        </>
      ) : (
        <>
          {finding ? (
            <p className="adventure-hint">
              {hint ? (
                t(finding.hint, vars)
              ) : (
                <button
                  type="button"
                  className="text-button"
                  onClick={() => setHint(true)}
                >
                  {t("힌트 보기")}
                </button>
              )}
            </p>
          ) : null}
          <div className="adventure-settings">
            <Settings
              config={d.config}
              onChange={(config) => edit((x) => updateConfig(x, config))}
            />
          </div>
        </>
      ),
      {
        label: t(
          finding ? "아직 고치는 중" : hadBug ? "확인하러 가기" : "다 바꿨어요",
        ),
        onClick: () => to(5),
        // 버그가 없는 미션은 한 가지를 바꾼 뒤에 넘어간다(설정을 펼쳤으면 스스로 정한다).
        disabled:
          Boolean(finding) ||
          (!hadBug && options.length > 0 && !more && !changed),
      },
      finding ? "curious" : "calm",
    );
  }
  if (at === 5)
    return shell(
      ran
        ? t("다시 눌러 보니 어땠나요?")
        : t("고친 앱을 다시 눌러 봐요. 정말 잘 움직이는지 확인해요."),
      <>
        {app}
        <div ref={after} className="adventure-after">
          {ran ? (
            <Cards
              label={t("다시 확인한 결과")}
              items={[t("기대한 대로 움직였어요"), t("아직 이상해요")]}
              onPick={(_, i) => {
                if (i === 1) return to(4);
                recordChecks();
                to(6);
              }}
            />
          ) : null}
        </div>
      </>,
    );
  if (at === 6)
    return shell(
      t(hadBug ? "왜 그렇게 고쳤나요?" : "왜 그렇게 바꿨나요?"),
      <Cards
        label={t("까닭 고르기")}
        items={reasons.map(([x]) => t(x))}
        picked={d.change.reason}
        onPick={(item, i) => {
          edit((x) => ({
            ...x,
            change: {
              ...x.change,
              reason: item,
              behavior: x.change.behavior || changed || m.task,
            },
          }));
          to(7, t(reasons[i][1]));
        }}
      />,
    );
  if (at === 7)
    return shell(
      t("이 앱의 규칙이에요. 가장 중요한 것 하나를 골라요."),
      <Cards
        label={t("규칙 고르기")}
        items={summary}
        onPick={(item) => {
          edit((x) => ({
            ...x,
            reflection: t("이 앱은 이렇게 움직여요: {rule}", { rule: item }),
          }));
          to(8, t("맞아요. 그 규칙이 이 앱을 움직여요. 누가 도와줬나요?"));
        }}
      />,
    );
  if (at === 8)
    return shell(
      t("마지막이에요. 누가 도와줬나요?"),
      <Cards
        label={t("도움받은 것 고르기")}
        items={helpChoices.map(([x]) => t(x))}
        picked={d.help}
        onPick={(item, i) => {
          edit((x) => ({ ...x, help: item }));
          updateWork({ adventureDone: true });
          to(9, `${t(helpChoices[i][1])} ${t("스티커를 받았어요!")}`);
        }}
      />,
    );
  return shell(
    t("모험을 끝냈어요! 스티커를 받았어요."),
    <>
      <p className="adventure-sticker">
        <span className="sticker">
          <Icon name={m.kind} size={20} /> {m.title}
        </span>
      </p>
      <div
        className="adventure-cards"
        role="group"
        aria-label={t("다음에 할 일")}
      >
        {nextMission ? (
          <button
            type="button"
            className="primary"
            onClick={() => start(nextMission)}
          >
            {t("다음 모험: {title}", {
              title: localizeMission(nextMission, lang).title,
            })}
          </button>
        ) : null}
        <button type="button" onClick={() => go("missions")}>
          {t("지도 보기")}
        </button>
        <button type="button" onClick={() => go(`work/${w.id}/0`)}>
          {t("공작소에서 더 만들기")}
        </button>
      </div>
    </>,
    undefined,
    "happy",
  );
}
