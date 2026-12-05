import "./late.css";
import { useSendGuard } from "./sendGuard";
import { useEffect, useRef, useState } from "react";
import { Inspection } from "./Inspection";
import { RunEvidenceContext } from "./runHistory";
import { PairPanel } from "./Pair";
import { diagnose } from "./diagnose";
import { missions } from "./data";
import { flowOrder, kinds, sceneNames, sceneOf } from "./model";
import type { Flow } from "./model";
import { localizeMission } from "./missionText";
import { challenges } from "./challenges";
import { Tour } from "./Tour";
import { Guide } from "./Guide";
import { FriendMission } from "./FriendMission";
import { WordHelp, stageWords } from "./WordHelp";
import {
  compareSnapshots,
  configSummary,
  explainDraft,
  updateConfig,
  updatePrediction,
} from "./learning";
import {
  arrangePrompt,
  correctionPrompt,
  stageDone,
  aiStatus,
  LIMITS,
  RUN_LOG_LIMIT,
} from "./model";
import type { Work, Snapshot, Mode, Mission, Version } from "./model";
import type { Navigate } from "./Pages";
import { debugFields, stageNames } from "./model";
import { isBugChallenge } from "./bugChallenge";
import { Field, Hint, Icon, Pill } from "./ui";
import { Settings } from "./Settings";
import { Preview } from "./Preview";
import { BlockPrompt, predictionStarters } from "./BlockPrompt";
import { SpeakButton } from "./Speak";
import { dateLocale, useLang, useT } from "./i18n";
import { rubric } from "./lessonData";
import { RubricChoices } from "./Rubric";
import { makePeerRequest } from "./peer";
import { backupFiles, downloadText } from "./storage";
import { markBackedUp } from "./backupReminder";
import { ShareButton } from "./Share";
import { standaloneHtml } from "./standalone";
import { QrSendButton } from "./QrShare";
import { peerPayload, workPayload } from "./qrTransfer";
const ruleKinds = ["rule", "sort", "loop", "list"];
// 목표 정하기의 칸: 앞의 세 칸만 먼저 보여 주고 나머지는 ‘더 자세히’ 안에 둔다.
export const promiseFields = [
  [
    "audience",
    "누가 사용할 앱인가요?",
    "예: 쉬는 시간에 함께 노는 우리 반 친구",
  ],
  [
    "problem",
    "어떤 문제를 해결하나요?",
    "예: 배운 내용을 재미있게 복습하고 싶어요.",
  ],
  [
    "done",
    "어떻게 되면 다 만든 걸까요?",
    "예: 한 문제에서는 점수가 한 번만 올라가요.",
  ],
  [
    "features",
    "어떤 기능과 결과가 필요한가요?",
    "예: 답을 고르면 안내와 점수가 나와요.",
  ],
  [
    "input",
    "무엇을 누르거나 입력하나요?",
    "예: 정답이라고 생각하는 선택지를 눌러요.",
  ],
  [
    "exceptions",
    "같은 것을 또 누르거나 다시 시작하면 어떻게 되나요?",
    "예: 여러 번 눌러도 한 번만 채점해요.",
  ],
] as const;
// 먼저 눌러 보는 흐름에서 길잡이가 단계마다 하는 말(단계 번호 순서)
export const guideLines = [
  "이 앱은 누구를 위한 걸까요? 예시를 읽고, 바꾸고 싶은 곳만 고쳐요.",
  "어떤 앱인지 내 말로 한두 줄만 적어 봐요. 버튼을 누르면 깔끔하게 정리해 줄게요.",
  "먼저 눌러 봐요! 누르기 전에 어떻게 될지 골라 보고, 맞았는지 확인해요.",
  "이상한 점을 찾았나요? 여기서 고치고, 다시 눌러서 확인해요.",
  "마지막이에요! 앱이 어떻게 움직이는지 친구에게 말하듯 적어요.",
];
// 단계마다 아직 남은 일(‘아직 남은 것’ 상자와 ‘지금 뭐 하면 돼요?’가 함께 쓴다).
export const stageTodos = [
  "예시를 읽고 ‘목표 정했어요’를 눌러요.",
  "내 말로 요청을 적고, 정리 버튼을 눌러요.",
  "예상을 적고, 실행 화면의 앱을 눌러 봐요.",
  "자동 검사를 누르고, 직접 눌러 본 결과와 고친 이유를 적어요.",
  "어떻게 움직이는지와 도움받은 것을 적어요.",
];
export const stageGuides = [
  "누가, 어떤 순간에 쓸 앱인지 약속해요.",
  "내 말로 적고, 검사할 수 있는 요청으로 정리해요.",
  "누르기 전에 예상하고, 설정과 결과를 비교해요.",
  "기대한 결과와 실제 결과를 나란히 적어요.",
  "어떻게 움직이는지, 무엇을 바꿨는지 설명해요.",
];
type Props = {
  work: Work;
  mission: Mission;
  step: number;
  mode: Mode;
  // 진행 순서(먼저 눌러 보기 / 활동지 순서). 없으면 활동지 순서다.
  flow?: Flow;
  go: Navigate;
  // track=false: 실행 기록처럼 학생이 고친 것이 아닌 변경은 되돌리기에 넣지 않는다.
  edit: (fn: (d: Snapshot) => Snapshot, track?: boolean) => void;
  copy: (text: string) => void;
  message: (s: string) => void;
  saveVersion: (label: string) => void;
  restore: (v: Version) => void;
  exportWork: () => void;
  deleteChecks: (ids: string[]) => void;
  deleteVersion: (v: Version) => void;
  readOnly?: boolean;
  takeOver?: () => void;
  undo?: () => void;
  redo?: () => void;
  updateWork?: (patch: Partial<Work>) => void;
};
export function Workspace({
  work: w,
  mission: m,
  step,
  mode,
  flow = "plan",
  go,
  edit,
  copy,
  message,
  saveVersion,
  restore,
  exportWork,
  deleteChecks,
  deleteVersion,
  readOnly = false,
  takeOver,
  undo,
  redo,
  updateWork = () => {},
}: Props) {
  const t = useT();
  const guard = useSendGuard();
  const lang = useLang();
  const d = w.draft;
  const done = stageDone(d);
  const predictionRef = useRef<HTMLDivElement>(null);
  // 보내기·내보내기 메뉴: 제자리에서 펼치므로 다른 곳을 가리지 않는다. Esc를 누르면 닫는다(QR 창이 열려 있을 때는 그대로 둔다).
  const menuRef = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      const menu = menuRef.current;
      if (
        e.key === "Escape" &&
        menu?.open &&
        !menu.querySelector("dialog[open]")
      )
        menu.open = false;
    };
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, []);
  const focusWhenReady = useRef(false);
  useEffect(() => {
    if (step === 2 && focusWhenReady.current) {
      predictionRef.current?.querySelector("textarea")?.focus();
      focusWhenReady.current = false;
    }
  }, [step]);
  const focusPrediction = () => {
    setPane("write");
    if (step === 2) predictionRef.current?.querySelector("textarea")?.focus();
    else {
      focusWhenReady.current = true;
      go(`work/${w.id}/2`);
    }
  };
  const [versionLabel, setVersionLabel] = useState("");
  // 친구에게 물어볼 것(요청 파일·QR에 담긴다). 작품에는 저장하지 않는다.
  const [peerQuestions, setPeerQuestions] = useState("");
  const questionList = peerQuestions.split("\n");
  const [compareA, setCompareA] = useState(w.versions[0]?.id ?? "");
  const [compareB, setCompareB] = useState("current");
  const checks = d.checks.filter((c) => c.revision === d.revision);
  const hintOpened = (n: number) => {
    if (n > w.hintsUsed) updateWork({ hintsUsed: n });
  };
  const self = w.selfAssessment ?? {
    levels: rubric.map(() => 0),
    note: "",
    at: new Date().toISOString(),
  };
  const patch = (p: Partial<Snapshot>, track = true) =>
    edit((s) => ({ ...s, ...p }), track);
  // 글 입력 칸 밖에서 Ctrl+Z / Ctrl+Shift+Z(또는 Ctrl+Y). 입력 칸 안은 브라우저의 글자 되돌리기를 쓴다.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, select, [contenteditable]")) return;
      const k = e.key.toLowerCase();
      const action =
        k === "z" ? (e.shiftKey ? redo : undo) : k === "y" ? redo : undefined;
      if (!action) return;
      e.preventDefault();
      action();
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [undo, redo]);
  // 다 마쳤을 때 권할 다음 미션: 같은 종류의 다음 번호, 없으면 다음 종류의 첫 미션.
  const nextMission =
    missions.find((x) => x.kind === m.kind && x.order === m.order + 1) ??
    missions.find(
      (x) => x.order === 1 && kinds.indexOf(x.kind) > kinds.indexOf(m.kind),
    );
  // 도전 과제: 지금 설정이 조건에 맞으면 달성한 것으로 작품에 적어 둔다(한 번 달성하면 남는다).
  const metNow = challenges[d.config.kind]
    .filter((c) => c.met(d.config))
    .map((c) => c.id);
  const metBefore = w.challengesMet ?? [];
  const newlyMet = metNow.filter((id) => !metBefore.includes(id)).join();
  useEffect(() => {
    if (step === 4 && newlyMet && !readOnly)
      updateWork({ challengesMet: [...metBefore, ...newlyMet.split(",")] });
    // 새로 달성한 과제가 생겼을 때만 적는다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, newlyMet, readOnly]);
  const settingsBlock = (
    <>
      <h3>{t("설정과 규칙")}</h3>
      <p className="muted small">
        {mode === "adult"
          ? t(
              "설정을 바꾸면 새 설정 버전이 생겨요. 이전 검사 기록은 보존되며 재검사가 필요해요.",
            )
          : t(
              "여기서 앱을 고쳐요. 고치면 실행 화면의 앱이 처음으로 돌아가고, 검사는 다시 해야 해요.",
            )}
      </p>
      <Settings
        config={d.config}
        onChange={(config) => edit((s) => updateConfig(s, config))}
      />
    </>
  );
  const promiseField = ([key, label, hint]: (typeof promiseFields)[number]) => (
    <Field
      key={key}
      area={key === "done"}
      label={t(label)}
      value={d.promise[key]}
      max={LIMITS.promise}
      placeholder={t(hint)}
      onChange={(v) =>
        patch({ promise: { ...d.promise, [key]: v }, goalReviewed: false })
      }
    />
  );
  const change = (key: keyof Snapshot["change"], v: string) =>
    patch({ change: { ...d.change, [key]: v } });
  const a = w.versions.find((v) => v.id === compareA)?.data ?? d;
  const b = w.versions.find((v) => v.id === compareB)?.data ?? d;
  const diff = compareSnapshots(a, b, t);
  const [sideBySide, setSideBySide] = useState(false);
  // 지금 뭐 하면 돼요?: 아직 기록하지 않은 첫 단계와 거기서 할 일을 알려 준다.
  const [helpOpen, setHelpOpen] = useState(false);
  const [pairOpen, setPairOpen] = useState(false);
  // 설정을 바꾸면 실행 화면이 처음으로 돌아간다. 조용히 바뀌지 않게 잠깐 알려 준다.
  const [resetNote, setResetNote] = useState(false);
  const seenRevision = useRef(d.revision);
  useEffect(() => {
    if (seenRevision.current === d.revision) return;
    seenRevision.current = d.revision;
    setResetNote(true);
    const id = setTimeout(() => setResetNote(false), 4000);
    return () => clearTimeout(id);
  }, [d.revision]);
  // 눌러 보기 장면에서 이미 예상을 골랐으면 앱부터 보여 준다(예상 전에는 적는 곳이 먼저다).
  const [pane, setPane] = useState<"write" | "app">(() =>
    flow === "play" && step === 2 && d.prediction.trim() ? "app" : "write",
  );
  // 단계를 옮기면 그 장면에 맞는 탭으로 돌아간다(좁은 화면).
  const predicted = Boolean(d.prediction.trim());
  const firstPane = useRef(true);
  useEffect(() => {
    if (firstPane.current) {
      firstPane.current = false;
      return;
    }
    setPane(flow === "play" && step === 2 && predicted ? "app" : "write");
    // 단계가 바뀔 때만 맞춘다(예상을 고쳐 쓰는 동안에는 탭을 바꾸지 않는다).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);
  // 고쳤을 때 알려 주기: 처음 작품에는 맞춤 힌트가 찾는 문제가 있었고 지금 설정에는 없다.
  const bugFixed =
    diagnose(w.versions[0]?.data.config ?? d.config).length > 0 &&
    diagnose(d.config).length === 0;
  // 진행 순서에 따라 단계 줄, 다음 단계, 남은 할 일을 정한다.
  const order = flowOrder(flow);
  const play = flow === "play";
  const position = order.indexOf(step);
  const nextStep = order[position + 1];
  const nextTodo = order.find((i) => !done[i]) ?? -1;
  return (
    <>
      <div className="workspace-heading">
        <div>
          <span className="eyebrow">
            {m.title} ·{" "}
            {t(d.activity === "practice" ? "기본 연습실" : "실제 AI 제작 활동")}
          </span>
          <h1>{d.title || t("제목 없는 작품")}</h1>
        </div>
        <div className="button-row">
          <button
            disabled={!undo || readOnly}
            aria-keyshortcuts="Control+Z"
            onClick={undo}
          >
            ↶ {t("되돌리기")}
          </button>
          <button
            disabled={!redo || readOnly}
            aria-keyshortcuts="Control+Shift+Z Control+Y"
            onClick={redo}
          >
            ↷ {t("다시 하기")}
          </button>
          <button onClick={exportWork}>
            <Icon name="download" />
            {t("파일 백업")}
          </button>
          <details className="more-menu" ref={menuRef}>
            <summary>
              <Icon name="send" />
              {t("보내기·내보내기")}
            </summary>
            <div className="more-menu-items">
              <button
                onClick={() =>
                  guard([w], () => {
                    downloadText(
                      `뚝딱-앱-${d.title || "작품"}.html`,
                      standaloneHtml(w, t, lang),
                      "text/html",
                    );
                    message(
                      t(
                        "앱 파일(HTML)을 내려받았어요. 인터넷 없이 브라우저에서 열려요.",
                      ),
                    );
                  })
                }
              >
                <Icon name="download" />
                {t("앱 파일로 내보내기")}
              </button>
              <ShareButton
                works={[w]}
                name={`뚝딱-작품-${d.title || "작품"}.json`}
                text={() => backupFiles([w])[0]}
                onShared={() => markBackedUp([w])}
                title={d.title || "뚝딱 작품"}
                message={message}
              />
              <QrSendButton
                works={[w]}
                payload={() => workPayload(w)}
                label={t("QR로 보내기")}
                message={message}
              />
            </div>
          </details>
          <button onClick={() => go(`portfolio/${w.id}`)}>
            {t("과정 포트폴리오")} <Icon name="arrow" />
          </button>
        </div>
      </div>
      <nav className="stage-nav" aria-label={t("학습 단계")}>
        {order.map((i, at) => (
          <button
            key={stageNames[i]}
            className={step === i ? "active" : done[i] ? "done" : ""}
            aria-current={step === i ? "step" : undefined}
            onClick={() => go(`work/${w.id}/${i}`)}
          >
            <span>{done[i] ? <Icon name="check" size={15} /> : at + 1}</span>
            {play ? (
              <em className="scene-name">{t(sceneNames[sceneOf[i]])}</em>
            ) : null}
            <b>{t(stageNames[i])}</b>
            <small>{t(done[i] ? "기록 완료" : "아직 할 일이 있어요")}</small>
          </button>
        ))}
      </nav>
      {/* 도움 한 줄: 다음 할 일, 화면 둘러보기, 짝 활동을 한 줄에 모아 할 일이 화면 위쪽에 오게 한다. */}
      <div className="help-row no-print">
        {mode !== "adult" ? (
          <button
            type="button"
            className="help-next"
            aria-expanded={helpOpen}
            onClick={() => setHelpOpen(!helpOpen)}
          >
            {t("지금 뭐 하면 돼요?")}
          </button>
        ) : null}
        <Tour />
        <button
          type="button"
          className="text-button"
          aria-expanded={pairOpen || Boolean(d.pair)}
          disabled={Boolean(d.pair)}
          onClick={() => setPairOpen(!pairOpen)}
        >
          {t("짝과 함께 하기")}
        </button>
        {helpOpen ? (
          <p role="status" className="help-wide">
            {nextTodo < 0 ? (
              t(
                "다섯 단계를 모두 했어요! 과정 포트폴리오를 보거나 다음 미션을 해 봐요.",
              )
            ) : (
              <>
                <b>
                  {t("{n}단계 {name}", {
                    n: order.indexOf(nextTodo) + 1,
                    name: t(stageNames[nextTodo]),
                  })}
                </b>
                : {t(stageTodos[nextTodo])}{" "}
                {nextTodo === step ? (
                  t("지금 이 화면에서 하면 돼요.")
                ) : (
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => go(`work/${w.id}/${nextTodo}`)}
                  >
                    {t("그 단계로 가기")} →
                  </button>
                )}
              </>
            )}
          </p>
        ) : null}
      </div>
      {pairOpen || d.pair ? (
        <PairPanel
          pair={d.pair}
          step={step}
          readOnly={readOnly}
          message={message}
          onChange={(pair) => patch({ pair })}
        />
      ) : null}
      {readOnly ? (
        <div role="alert" className="warning tab-lock no-print">
          <p>
            <b>{t("다른 탭에서 이 작품을 편집하고 있어요.")}</b>{" "}
            {t(
              "이 탭은 읽기 전용이에요. 두 탭에서 함께 고치면 나중에 저장한 쪽이 앞의 내용을 덮어쓸 수 있어요.",
            )}
          </p>
          <button className="primary" onClick={takeOver}>
            {t("이 탭에서 편집하기")}
          </button>
        </div>
      ) : null}
      <div className="workspace-meta">
        <span>
          <span className="status-dot" />
          {t(w.editingLabel)} · {t("고치면 실행 화면의 앱에 바로 반영돼요")}
        </span>
        {play && step === 2 ? null : (d.config.kind === "quiz" &&
            (d.config.scoring === "attempt" || !d.config.resetScore)) ||
          (d.config.kind === "timer" && !d.config.showEnd) ||
          (d.config.kind === "pattern" && d.config.edge === "wrap") ||
          (m.learningError &&
            d.config.kind === "story" &&
            d.config.scenes[0]?.choices[1]?.to === "tree") ||
          // 만약 규칙·분류·반복·목록은 맞춤 힌트와 같은 규칙으로 본다(가린 조건, 한 번 더 도는 반복 등).
          (ruleKinds.includes(d.config.kind) &&
            diagnose(d.config).length > 0) ? (
          <Pill tone="orange">{t("학습용 오류 규칙 포함")}</Pill>
        ) : (
          <Pill tone="green">{t("현재 설정으로 검사해 보세요")}</Pill>
        )}
      </div>
      <fieldset className="plain-fieldset" disabled={readOnly}>
        <div className="activity-switch no-print">
          <button
            className={d.activity === "practice" ? "active" : ""}
            onClick={() => patch({ activity: "practice" })}
          >
            {t("기본 연습실")}
          </button>
          <button
            className={d.activity === "ai" ? "active" : ""}
            onClick={() => patch({ activity: "ai" })}
          >
            {t("실제 AI 제작 기록")}
          </button>
          <span>
            {d.activity === "practice"
              ? mode === "adult"
                ? t("준비된 코드와 규칙을 바꾸며 연습해요.")
                : t(
                    "지금은 기본 연습실이에요. 옆의 탭은 선생님과 함께할 때만 써요.",
                  )
              : t("외부 도구는 교사·성인이 조작해요.")}
          </span>
        </div>
        {d.activity === "ai" ? (
          <section className="panel ai-panel">
            <Pill>
              {t("실제 AI 활동")} · {t(aiStatus(d.ai))}
            </Pill>
            <h2>{t("요청은 여기서, 실제 제작은 외부 도구에서")}</h2>
            <p>
              {mode !== "adult"
                ? t(
                    "내가 쓴 요청문과 검사 조건을 교사·성인에게 전달해요. 교사·성인이 외부 AI 도구로 만들고 실행하면, 그 결과를 함께 관찰해요.",
                  )
                : t(
                    "외부 AI 개발 도구에 요청문을 붙여 넣어 생성·실행한 뒤 직접 관찰한 결과를 기록하세요.",
                  )}{" "}
              {t("복사만으로 실제 제작이 완료되지는 않아요.")}
            </p>
            <div className="button-row">
              <button
                onClick={() =>
                  copy(d.arrangedPrompt || arrangePrompt(d.promise, mode))
                }
              >
                <Icon name="copy" />
                {t("제작 요청문 복사")}
              </button>
              <button onClick={() => copy(correctionPrompt(d.change, t))}>
                {t("수정 요청문 복사")}
              </button>
            </div>
            <div className="form-grid">
              <Field
                max={LIMITS.short}
                label={t("실제로 사용한 외부 AI 도구명")}
                value={d.ai.tool}
                onChange={(v) => patch({ ai: { ...d.ai, tool: v } })}
              />
              <Field
                label={t("도구에서 도움받은 내용")}
                value={d.ai.help}
                onChange={(v) => patch({ ai: { ...d.ai, help: v } })}
              />
            </div>
            <Field
              area
              label={t("외부 실행 전 예상")}
              value={d.ai.expected}
              onChange={(v) => patch({ ai: { ...d.ai, expected: v } })}
            />
            <Field
              area
              label={t("외부 결과의 검사 기준")}
              value={d.ai.criteria}
              onChange={(v) => patch({ ai: { ...d.ai, criteria: v } })}
            />
            <Field
              area
              label={t("실제로 실행하여 관찰한 결과")}
              value={d.ai.observation}
              onChange={(v) => patch({ ai: { ...d.ai, observation: v } })}
            />
            <label className="field">
              <span>{t("내가 확인한 외부 결과")}</span>
              <select
                value={d.ai.result}
                onChange={(e) =>
                  patch({
                    ai: {
                      ...d.ai,
                      result: e.target.value as Snapshot["ai"]["result"],
                    },
                  })
                }
              >
                <option value="unobserved">{t("아직 확인하지 않음")}</option>
                <option value="pass">
                  {t("직접 검사 기준 충족을 관찰함")}
                </option>
                <option value="revise">{t("수정할 동작을 관찰함")}</option>
              </select>
            </label>
            <Field
              area
              label={t("외부 AI에 보낼 수정 요청문")}
              value={d.ai.revisionPrompt}
              onChange={(v) => patch({ ai: { ...d.ai, revisionPrompt: v } })}
            />
            <button onClick={() => copy(d.ai.revisionPrompt)}>
              {t("이 수정 요청문 복사")}
            </button>
            <p className="small muted">
              {t(
                "아래 실행 화면과 자동 검사는 기본 연습 템플릿만 확인해요. 외부 AI 코드의 동작을 자동 검증하지 않아요.",
              )}
            </p>
          </section>
        ) : null}
      </fieldset>
      {/* 좁은 화면(휴대전화)에서는 적는 곳과 앱을 탭으로 나눠 한 번에 하나만 보여 준다. 넓은 화면에서는 둘 다 보인다. */}
      {bugFixed && mode !== "adult" && (step === 2 || step === 3) ? (
        <div className="fix-cheer no-print">
          <Guide cheer>
            <b>{t("버그를 고쳤어요!")}</b>{" "}
            {t(
              "처음 작품에 있던 문제가 지금 설정에는 없어요. 다시 눌러서 정말 고쳐졌는지 확인해 봐요.",
            )}
          </Guide>
        </div>
      ) : null}
      <div className="pane-tabs no-print">
        <button
          type="button"
          aria-pressed={pane === "write"}
          onClick={() => setPane("write")}
        >
          {t("적기·고치기")}
        </button>
        <button
          type="button"
          aria-pressed={pane === "app"}
          onClick={() => setPane("app")}
        >
          {t("앱 눌러 보기")}
        </button>
      </div>
      <div className="workbench" data-pane={pane}>
        <section className="panel editing-panel">
          <fieldset className="plain-fieldset" disabled={readOnly}>
            <div className="step-heading">
              <Pill>STEP {String(position + 1).padStart(2, "0")}</Pill>
              <h2>{t(stageNames[step])}</h2>
              <p>{t(stageGuides[step])}</p>
              <SpeakButton
                text={[
                  t(stageNames[step]),
                  t(stageGuides[step]),
                  ["", "", m.prediction, m.task, m.closing][step],
                ]
                  .filter(Boolean)
                  // 문장 끝 마침표가 겹치지 않게 이어 붙인다.
                  .map((s) => s.replace(/[.。]$/, ""))
                  .join(". ")}
                label={t("이 단계 안내 듣기")}
              />
              {play ? (
                <Guide mood={step === 2 || step === 3 ? "curious" : "calm"}>
                  {t(guideLines[step])}
                </Guide>
              ) : null}
              {mode !== "adult" ? <WordHelp words={stageWords[step]} /> : null}
            </div>
            {step === 0 ? (
              <>
                <div className="note">
                  {t(
                    "아래 글은 예시예요. 그대로 써도 되고 내 생각대로 고쳐도 돼요. 다 읽었으면 아래의 ‘목표 정했어요’를 눌러요.",
                  )}
                </div>
                <Field
                  max={LIMITS.short}
                  label={t("작품 제목")}
                  value={d.title}
                  onChange={(v) => patch({ title: v })}
                />
                {promiseFields.slice(0, 3).map(promiseField)}
                {/* 처음 하는 학생은 세 가지만 정한다. 나머지는 예시가 채워져 있고, 펼쳐서 고칠 수 있다. */}
                <details className="hint more-promise" open={mode === "adult"}>
                  <summary>{t("더 자세히 정하기 (하고 싶을 때만)")}</summary>
                  {promiseFields.slice(3).map(promiseField)}
                </details>
                <details className="hint" open={mode !== "adult"}>
                  <summary>{t("입력 · 조건 · 앱이 기억하는 값")}</summary>
                  <p>
                    {t(
                      "입력은 내가 누른 답이에요. 조건은 “정답인가? 이미 답했나?”를 확인하는 약속이에요. 앱은 점수와 문제 번호처럼 다음 행동에도 필요한 값을 기억해요.",
                    )}
                  </p>
                </details>
              </>
            ) : null}
            {step === 1 ? (
              <>
                {mode !== "adult" ? (
                  <ol className="note plan-steps">
                    <li>{t("① 만들고 싶은 앱을 내 말로 적어요.")}</li>
                    <li>
                      {t(
                        "② 버튼을 누르면 앞에서 정한 목표로 깔끔하게 정리돼요.",
                      )}
                    </li>
                    <li>
                      {t(
                        "여기 쓴 글은 계획이에요. 앱은 다음 단계에서 설정을 바꿔 직접 고쳐요.",
                      )}
                    </li>
                  </ol>
                ) : null}
                {mode === "easy" ? (
                  <BlockPrompt
                    kind={w.kind}
                    current={d.originalPrompt}
                    onInsert={(v) => patch({ originalPrompt: v })}
                  />
                ) : mode === "child" ? (
                  <details className="hint">
                    <summary>
                      {t("글쓰기가 어렵다면 · 낱말 블록으로 만들기")}
                    </summary>
                    <BlockPrompt
                      kind={w.kind}
                      current={d.originalPrompt}
                      onInsert={(v) => patch({ originalPrompt: v })}
                    />
                  </details>
                ) : null}
                <Field
                  area
                  label={t("내가 처음 쓴 요청문 (원문)")}
                  value={d.originalPrompt}
                  placeholder={
                    mode !== "adult"
                      ? t(
                          "우리 반 친구가 쓸 퀴즈를 만들고 싶어요. 답을 고르면…",
                        )
                      : t("목적과 원하는 기능을 자유롭게 적으세요.")
                  }
                  onChange={(v) => patch({ originalPrompt: v })}
                />
                <button
                  className="primary"
                  onClick={() =>
                    patch({ arrangedPrompt: arrangePrompt(d.promise, mode) })
                  }
                >
                  <Icon name="spark" />
                  {t("만들기 약속으로 요청문 정리")}
                </button>
                <Field
                  area
                  label={t("정리한 제작 요청문")}
                  value={d.arrangedPrompt}
                  onChange={(v) => patch({ arrangedPrompt: v })}
                />
                <button
                  disabled={!d.arrangedPrompt.trim()}
                  onClick={() => copy(d.arrangedPrompt)}
                >
                  <Icon name="copy" />
                  {t("제작 요청문 복사")}
                </button>
                {mode === "adult" ? (
                  <div className="note">
                    {t(
                      "원문은 따로 보존해요. 자유롭게 적은 문장을 실행 코드로 바꾸지 않아요. 실행 결과는 다음 단계에서 확인한 설정과 규칙에 따라 결정돼요.",
                    )}
                  </div>
                ) : null}
              </>
            ) : null}
            {step === 2 ? (
              <>
                <div className="prompt-question">{m.prediction}</div>
                {play && m.choices?.length ? (
                  // 글로 적기 어려우면 먼저 골라 본다. 고른 말이 예상 칸에 들어가고, 고쳐 쓸 수 있다.
                  <fieldset className="plain-fieldset guess-choices">
                    <legend>{t("어떻게 될 것 같나요? 하나 골라 봐요.")}</legend>
                    {m.choices.map((c) => (
                      <button
                        type="button"
                        key={c}
                        aria-pressed={d.prediction === t(c)}
                        onClick={() => {
                          edit((x) => updatePrediction(x, t(c)), true);
                          // 좁은 화면에서는 예상을 고르면 바로 앱을 눌러 볼 수 있게 탭을 바꾼다.
                          setPane("app");
                        }}
                      >
                        {t(c)}
                      </button>
                    ))}
                  </fieldset>
                ) : null}
                <div ref={predictionRef}>
                  <Field
                    area
                    label={t("실행 전 나의 예상")}
                    value={d.prediction}
                    placeholder={t(
                      "이렇게 누르면… 이렇게 될 것 같아요. 왜냐하면…",
                    )}
                    onChange={(v) => edit((s) => updatePrediction(s, v))}
                  />
                  {mode === "easy" ? (
                    <div
                      className="block-row"
                      role="group"
                      aria-label={t("예상 문장 시작 블록")}
                    >
                      {predictionStarters
                        .map((k) => t(k))
                        .map((b) => (
                          <button
                            key={b}
                            type="button"
                            className="block-chip"
                            onClick={() =>
                              edit((s) =>
                                updatePrediction(
                                  s,
                                  s.prediction ? `${s.prediction} ${b}` : b,
                                ),
                              )
                            }
                          >
                            + {b}
                          </button>
                        ))}
                    </div>
                  ) : null}
                </div>
                {d.prediction.trim() && d.runRevision === d.revision ? (
                  <fieldset className="prediction-check">
                    <legend>{t("실제로 눌러 보니 예상과 어땠나요?")}</legend>
                    <div className="button-row">
                      {(
                        [
                          ["match", "예상대로였어요"],
                          ["differ", "예상과 달랐어요"],
                        ] as const
                      ).map(([v, label]) => (
                        <button
                          key={v}
                          type="button"
                          className={d.predictionCheck === v ? "active" : ""}
                          aria-pressed={d.predictionCheck === v}
                          onClick={() => patch({ predictionCheck: v })}
                        >
                          {t(label)}
                        </button>
                      ))}
                    </div>
                    {d.predictionCheck ? (
                      <Field
                        area
                        label={t(
                          d.predictionCheck === "differ"
                            ? "무엇이 달랐나요? 틀린 예상도 소중한 배움이에요"
                            : "어떤 점이 맞았나요?",
                        )}
                        value={d.predictionNote ?? ""}
                        max={500}
                        onChange={(v) => patch({ predictionNote: v })}
                      />
                    ) : null}
                  </fieldset>
                ) : null}
                <button
                  type="button"
                  className="jump-preview"
                  onClick={() => setPane("app")}
                >
                  {t("앱 눌러 보러 가기")} →
                </button>
                {play ? (
                  // 먼저 눌러 보는 흐름: 이 장면에서는 누르는 데 집중하고, 설정은 펼쳐서 살펴본다. 고치는 일은 다음 장면에서 한다.
                  <details className="hint settings-peek">
                    <summary>
                      {t("설정 살펴보기 (고치는 건 다음 장면에서)")}
                    </summary>
                    {settingsBlock}
                  </details>
                ) : (
                  settingsBlock
                )}
                <Hint hints={m.hints} onOpen={hintOpened} />
              </>
            ) : null}
            {step === 3 ? (
              <>
                <div className="prompt-question">
                  <b>{t("이번 수정 과제")}</b>
                  <p>{m.task}</p>
                </div>
                {play ? (
                  // 고치기 장면: 설정을 바로 여기서 고친다.
                  <details className="hint settings-fix" open>
                    <summary>{t("여기서 앱을 고쳐요")}</summary>
                    {/* 설정이 길어도 검사가 화면 밖으로 밀리지 않게, 정해진 높이 안에서 스크롤한다. */}
                    <div className="settings-scroll">{settingsBlock}</div>
                  </details>
                ) : null}
                <Inspection
                  draft={d}
                  mission={m}
                  onChange={(checks) => patch({ checks })}
                  message={message}
                  deleteChecks={deleteChecks}
                />
                {isBugChallenge(w) ? (
                  <fieldset className="debug-log">
                    <legend>{t("버그 탐정 일지")}</legend>
                    <p className="small muted">
                      {t(
                        "탐정처럼 차례로 적어요. 틀린 의심도 괜찮아요. 다 적으면 성장 포트폴리오에 모여요.",
                      )}
                    </p>
                    {debugFields.map(([key, label, hint]) => (
                      <Field
                        key={key}
                        area
                        max={LIMITS.promise}
                        label={t(label)}
                        placeholder={t(hint)}
                        value={d.debugLog?.[key] ?? ""}
                        onChange={(v) =>
                          patch({
                            debugLog: {
                              suspect: "",
                              experiment: "",
                              result: "",
                              fix: "",
                              ...d.debugLog,
                              [key]: v,
                            },
                          })
                        }
                      />
                    ))}
                  </fieldset>
                ) : null}
                <h3>{t("바꾼 내용과 이유를 남겨요")}</h3>
                <Field
                  label={t("바꾸려는 동작")}
                  value={d.change.behavior}
                  placeholder={t(
                    "예: 한 번 답한 문제는 다시 채점하지 않게 바꿨어요.",
                  )}
                  onChange={(v) => change("behavior", v)}
                />
                <Field
                  area
                  label={t("왜 이렇게 수정했나요?")}
                  value={d.change.reason}
                  placeholder={t(
                    "문제가 없었다면, 무엇을 더 좋게 바꾸었거나 그대로 둔 이유를 적어도 좋아요.",
                  )}
                  onChange={(v) => change("reason", v)}
                />
                <details className="correction-extra">
                  <summary>{t("수정 요청문을 보낼 때 · 자세한 기록")}</summary>
                  {(
                    [
                      ["situation", "어떤 상황에서 생긴 문제인가요?"],
                      ["expected", "기대한 결과"],
                      ["actual", "실제 결과"],
                      ["keep", "그대로 유지할 동작"],
                      ["retest", "수정 후 다시 할 검사"],
                    ] as const
                  ).map(([key, label]) => (
                    <Field
                      key={key}
                      label={t(label)}
                      value={d.change[key]}
                      onChange={(v) => change(key, v)}
                    />
                  ))}
                  <button onClick={() => copy(correctionPrompt(d.change, t))}>
                    <Icon name="copy" />
                    {t("수정 요청문 복사")}
                  </button>
                </details>
                <details className="note peer-request" open={mode === "adult"}>
                  <summary>
                    <b>{t("친구에게 검사 부탁하기")}</b> {t("(하고 싶을 때만)")}
                  </summary>
                  <p>
                    {t(
                      "요청 파일에는 앱 설정과 검사 항목만 들어가요. 친구가 자기 기기의 ‘친구 작품 검사하기’에서 열어 결과 파일을 돌려주면, ‘파일 가져오기’로 열어 친구 의견 기록으로 더해요.",
                    )}
                  </p>
                  <Field
                    area
                    label={t(
                      "친구에게 물어볼 것 (선택 · 한 줄에 하나, 5개까지)",
                    )}
                    placeholder={t("예: 점수가 두 번 오르는지 확인해 줘")}
                    value={peerQuestions}
                    max={LIMITS.checkText * 5}
                    onChange={setPeerQuestions}
                  />
                  <button
                    onClick={() =>
                      guard([w], () =>
                        downloadText(
                          `친구검사요청-${d.title || "작품"}.json`,
                          JSON.stringify(makePeerRequest(w, questionList)),
                          "application/json",
                        ),
                      )
                    }
                  >
                    <Icon name="download" />
                    {t("친구 검사 요청 파일 만들기")}
                  </button>
                  <ShareButton
                    works={[w]}
                    name={`친구검사요청-${d.title || "작품"}.json`}
                    text={() =>
                      JSON.stringify(makePeerRequest(w, questionList))
                    }
                    title={t("친구 검사 요청")}
                    message={message}
                    label={t("요청 파일 공유로 보내기")}
                  />
                  <QrSendButton
                    works={[w]}
                    payload={() => peerPayload(w, questionList)}
                    label={t("요청을 QR로 보내기")}
                    message={message}
                  />
                </details>
                <button className="subtle" onClick={() => go(`work/${w.id}/2`)}>
                  {t("설정으로 돌아가 수정하기")} <Icon name="arrow" />
                </button>
                <Hint hints={m.hints} onOpen={hintOpened} />
              </>
            ) : null}
            {step === 4 ? (
              <>
                <details className="panel challenge-panel">
                  <summary>
                    {t("더 해 보기 · 도전 과제 {n}개", {
                      n: challenges[d.config.kind].length,
                    })}
                  </summary>
                  <p className="small">
                    {t(
                      "정답이 하나가 아니에요. 설정을 바꿔 조건에 맞는 앱을 만들면 여기에 달성 표시가 생겨요.",
                    )}
                  </p>
                  <ul className="challenge-list">
                    {challenges[d.config.kind].map((c) => {
                      const met = c.met(d.config) || metBefore.includes(c.id);
                      return (
                        <li key={c.id} className={met ? "met" : ""}>
                          <span>{t(c.text)}</span>
                          <Pill tone={met ? "green" : "paper"}>
                            {t(met ? "달성!" : "아직")}
                          </Pill>
                        </li>
                      );
                    })}
                  </ul>
                  <button
                    className="subtle"
                    onClick={() => go(`work/${w.id}/2`)}
                  >
                    {t("설정 바꾸러 가기")} <Icon name="arrow" />
                  </button>
                </details>
                <div className="prompt-question">{m.closing}</div>
                <Field
                  area
                  label={t("작동 원리와 배운 점")}
                  value={d.reflection}
                  placeholder={t(
                    "내가 누른 것 → 적용한 규칙 → 기억하는 값 → 화면에 나온 결과",
                  )}
                  onChange={(v) => patch({ reflection: v })}
                />
                <button
                  type="button"
                  onClick={() => {
                    const draft = explainDraft(d, t);
                    if (!draft) {
                      message(
                        t(
                          "먼저 ‘예상하고 실행’ 단계에서 눌러 보고 ‘이 기록을 증거로 남기기’를 눌러 주세요.",
                        ),
                      );
                      return;
                    }
                    const text = d.reflection.trim();
                    patch({
                      reflection: (text ? `${text}\n` : "") + draft,
                    });
                    message(
                      t("설명 틀을 채웠어요. 빈 곳을 내 말로 고쳐 써요."),
                    );
                  }}
                >
                  <Icon name="spark" />
                  {t("실행 기록으로 설명 틀 채우기")}
                </button>
                <Field
                  area
                  label={t("친구·교사·도구에게 도움받은 내용")}
                  value={d.help}
                  placeholder={t(
                    "어떤 도움을 받았나요? 혼자 했다면 그렇게 적어도 좋아요.",
                  )}
                  onChange={(v) => patch({ help: v })}
                />
                <div className="badges">
                  {checks.some((c) => c.status === "pass") ? (
                    <Pill tone="green">{t("✓ 검사 확인 기록")}</Pill>
                  ) : null}
                  {d.checks.some((c) => c.revision !== d.revision) &&
                  checks.some((c) => c.status === "pass") ? (
                    <Pill>{t("✓ 설정 변경 후 재검사 기록")}</Pill>
                  ) : null}
                  {d.change.reason.trim() ? (
                    <Pill tone="orange">{t("✓ 수정 이유 작성")}</Pill>
                  ) : null}
                </div>
                <p>
                  {t(
                    "배지는 확인 가능한 기록에 연결돼요. 이해도나 창의성 점수는 자동으로 매기지 않아요.",
                  )}
                </p>
                <section
                  className="self-assessment"
                  aria-labelledby="self-assessment-title"
                >
                  <h3 id="self-assessment-title">
                    {t("나의 과정 스스로 평가하기")}
                  </h3>
                  <p className="small muted">
                    {t(
                      "내 기록을 보고 네 가지 항목에서 어디까지 했는지 골라요. 선생님 평가와 함께 포트폴리오에 나와요.",
                    )}
                  </p>
                  <RubricChoices
                    name={`self-${w.id}`}
                    easy={mode !== "adult"}
                    levels={self.levels}
                    disabled={readOnly}
                    onChange={(levels) =>
                      updateWork({
                        selfAssessment: {
                          ...self,
                          levels,
                          at: new Date().toISOString(),
                        },
                      })
                    }
                  />
                  <Field
                    area
                    label={t("스스로 돌아보며 다음에 해 볼 것")}
                    value={self.note}
                    onChange={(note) =>
                      updateWork({
                        selfAssessment: {
                          ...self,
                          note,
                          at: new Date().toISOString(),
                        },
                      })
                    }
                  />
                </section>
                {readOnly ? null : <FriendMission work={w} message={message} />}
                {done.every(Boolean) ? (
                  <section
                    className="finish-panel"
                    aria-labelledby="finish-title"
                  >
                    <h3 id="finish-title">{t("다섯 단계를 모두 마쳤어요!")}</h3>
                    <p>
                      {t(
                        "목표를 정하고, 예상하고, 검사하고, 고친 까닭까지 적었어요. 내가 한 일은 포트폴리오에 모여 있어요.",
                      )}
                    </p>
                    <p className="finish-sticker">
                      <b>{t("스티커를 받았어요!")}</b>
                      <span className="sticker-list">
                        <span className="sticker">
                          <Icon name={m.kind} size={20} /> {m.title}
                        </span>
                      </span>
                      <button
                        type="button"
                        className="text-button"
                        onClick={() => go("library")}
                      >
                        {t("내 스티커 판 보기")} →
                      </button>
                    </p>
                    {nextMission ? (
                      <button
                        className="primary"
                        onClick={() => go(`mission/${nextMission.id}`)}
                      >
                        {t("다음 미션: {title}", {
                          title: localizeMission(nextMission, lang).title,
                        })}{" "}
                        <Icon name="arrow" />
                      </button>
                    ) : null}
                  </section>
                ) : null}
                <button
                  className="primary"
                  onClick={() => go(`portfolio/${w.id}`)}
                >
                  {t("포트폴리오 모아 보기")} <Icon name="arrow" />
                </button>
              </>
            ) : null}
            <div className="step-bottom">
              <span className={done[step] ? "small muted" : "todo-note"}>
                {done[step] ? null : <b>{t("아직 남은 것")}</b>}
                {done[step]
                  ? t("이 단계의 기록이 채워졌어요.")
                  : t(stageTodos[step])}
              </span>
              <button
                className="primary"
                onClick={() =>
                  step === 0
                    ? Object.values(d.promise).every((v) => v.trim())
                      ? (patch({ goalReviewed: true }),
                        go(`work/${w.id}/${nextStep}`))
                      : message(t("빈 만들기 약속을 먼저 채워 주세요."))
                    : nextStep !== undefined
                      ? go(`work/${w.id}/${nextStep}`)
                      : saveVersion(versionLabel || t("설명과 성찰 기록"))
                }
              >
                {t(
                  step === 0
                    ? "목표 정했어요"
                    : nextStep !== undefined
                      ? "다음 단계"
                      : "이 과정 버전으로 저장",
                )}
                <Icon name="arrow" size={17} />
              </button>
            </div>
          </fieldset>
        </section>
        <aside
          className={"preview-panel panel" + (resetNote ? " just-reset" : "")}
        >
          <div className="preview-heading">
            <Icon name="play" size={18} />
            <h2>{t("직접 해 보는 작은 앱")}</h2>
            <Pill tone="paper">{t("기본 연습")}</Pill>
          </div>
          {resetNote ? (
            <p className="preview-reset" aria-live="polite">
              {t("설정이 바뀌어 앱이 처음부터 다시 시작했어요.")}
            </p>
          ) : null}
          {step < 2 && mode !== "adult" && !play ? (
            <p className="preview-early">
              {t(
                "지금은 미리 보기예요. 눌러 봐도 되지만, 3단계에서 예상을 적고 제대로 눌러 볼 거예요.",
              )}
            </p>
          ) : null}
          {!d.prediction.trim() ? (
            <div className="prediction-nudge">
              <b>{t("누르기 전에, 어떻게 될지 예상해 볼까요?")}</b>
              <p>{t("예상을 적은 다음 직접 실행하면 과정 기록으로 남아요.")}</p>
              <button onClick={focusPrediction}>
                {t("먼저 예상 적기")} <Icon name="arrow" size={16} />
              </button>
            </div>
          ) : null}
          <RunEvidenceContext.Provider
            value={
              readOnly
                ? null
                : (steps) => {
                    const kept = steps.slice(-RUN_LOG_LIMIT);
                    patch({
                      runLog: {
                        revision: d.revision,
                        at: new Date().toISOString(),
                        steps: kept.map(({ label, state }) => ({
                          label,
                          state,
                        })),
                      },
                    });
                    message(
                      t(
                        "실행 기록 {n}개를 증거로 남겼어요. 포트폴리오에 나와요.",
                        { n: kept.length },
                      ),
                    );
                  }
            }
          >
            <Preview
              key={`${w.id}:${d.revision}:${d.config.kind === "timer" ? step : "stable"}`}
              config={d.config}
              onRun={() => {
                if (d.prediction.trim() && d.runRevision !== d.revision)
                  patch({ runRevision: d.revision }, false);
              }}
            />
          </RunEvidenceContext.Provider>
          <div className="preview-advice">
            <Icon name="help" size={18} />
            <p>
              {t("예상과 달라도 괜찮아요.")}
              <br />
              {t("어떤 규칙 때문인지 찾아보는 게 배움이에요.")}
            </p>
          </div>
        </aside>
      </div>
      <details className="panel versions">
        <summary>
          <Icon name="folder" />
          <b>{t("수정 버전 · 비교와 복원")}</b>
          <span>{t("{n} / 30개", { n: w.versions.length })}</span>
        </summary>
        <fieldset className="plain-fieldset" disabled={readOnly}>
          <p>
            {t(
              "버전은 고치기 전후의 모습을 이름 붙여 남긴 것이에요. 저장한 모습을 비교하거나 다시 열 수 있어요.",
            )}
          </p>
          <div className="version-save">
            <Field
              max={LIMITS.short}
              label={t("이번 버전 이름")}
              value={versionLabel}
              placeholder={t("예: 중복 점수 수정 후 재검사")}
              onChange={setVersionLabel}
            />
            <button
              className="primary"
              disabled={w.versions.length >= LIMITS.versions}
              onClick={() => {
                saveVersion(versionLabel);
                setVersionLabel("");
              }}
            >
              {t("현재 편집본을 버전으로 저장")}
            </button>
          </div>
          <p className="small muted">
            {mode === "adult"
              ? t(
                  "자동 저장은 현재 편집 내용을 보관해요. 버전 저장은 설정·검사·수정 이유를 한 묶음으로 남겨요. 복원 전 편집본도 버전으로 보존해요. 버전은 30개·묶음 600KB까지, 직접 검사 글은 항목당 500자까지 보관해요.",
                )
              : t(
                  "고친 내용은 저절로 저장돼요. ‘버전으로 저장’을 누르면 지금 모습에 이름을 붙여 남겨 두고, 나중에 다시 열 수 있어요. 30개까지 남길 수 있어요.",
                )}
          </p>
          <div className="version-list">
            {w.versions.map((v, i) => (
              <div key={v.id}>
                <span>
                  <b>
                    V{i + 1} · {t(v.label)}
                  </b>
                  <small>
                    {t(v.reason)} ·{" "}
                    {new Date(v.at).toLocaleString(dateLocale(lang))}
                  </small>
                </span>
                <button
                  disabled={w.versions.length >= LIMITS.versions}
                  onClick={() => restore(v)}
                >
                  {t("이 버전 복원")}
                </button>
                {i > 0 ? (
                  <button
                    className="danger-text"
                    onClick={() => deleteVersion(v)}
                  >
                    {t("이 버전 삭제")}
                  </button>
                ) : null}
              </div>
            ))}
          </div>
        </fieldset>
        <section className="compare-diff" aria-labelledby="compare-diff-title">
          <h3 id="compare-diff-title">{t("두 버전에서 바뀐 점")}</h3>
          {diff.sameConfig && !diff.fields.length ? (
            <p>{t("설정과 기록이 같아요.")}</p>
          ) : (
            <>
              {diff.sameConfig ? (
                <p>{t("설정과 규칙은 같아요.")}</p>
              ) : (
                <ul className="diff-list">
                  {diff.removed.map((line) => (
                    <li key={"-" + line} className="diff-removed">
                      <span className="sr-only">{t("이전에만 있음:")} </span>
                      {line}
                    </li>
                  ))}
                  {diff.added.map((line) => (
                    <li key={"+" + line} className="diff-added">
                      <span className="sr-only">{t("다음에 새로 생김:")} </span>
                      {line}
                    </li>
                  ))}
                  {!diff.removed.length && !diff.added.length ? (
                    <li>
                      {t(
                        "요약에 드러나지 않는 설정(문항·장면 내용 등)이 바뀌었어요.",
                      )}
                    </li>
                  ) : null}
                </ul>
              )}
              {diff.fields.length ? (
                <p>
                  {t("바뀐 기록:")} {diff.fields.map((f) => t(f)).join(" · ")}
                </p>
              ) : null}
            </>
          )}
          <button
            aria-expanded={sideBySide}
            onClick={() => setSideBySide((v) => !v)}
          >
            <Icon name="play" />
            {t(sideBySide ? "나란히 실행 닫기" : "두 버전 나란히 실행해 보기")}
          </button>
          {sideBySide ? (
            <div className="side-by-side">
              {[
                { name: t("이전 버전 실행"), data: a },
                { name: t("다음 버전 실행"), data: b },
              ].map((v) => (
                <section key={v.name} className="side-run" aria-label={v.name}>
                  <h4>
                    {v.name} · {v.data.title}
                  </h4>
                  <Preview
                    key={v.data.revision}
                    config={v.data.config}
                    onRun={() => {}}
                  />
                </section>
              ))}
            </div>
          ) : null}
          <p className="small muted">
            {t(
              "나란히 실행은 비교용이에요. 여기서 누른 결과는 실행 기록으로 남지 않아요.",
            )}
          </p>
        </section>
        <div className="compare-grid">
          {[
            { selected: compareA, set: setCompareA, data: a },
            { selected: compareB, set: setCompareB, data: b },
          ].map((v, i) => (
            <div key={i}>
              <label className="field">
                <span>
                  {t(i === 0 ? "비교할 이전 버전" : "비교할 다음 버전")}
                </span>
                <select
                  value={v.selected}
                  onChange={(e) => v.set(e.target.value)}
                >
                  <option value="current">{t("현재 편집본")}</option>
                  {w.versions.map((ver, k) => (
                    <option key={ver.id} value={ver.id}>
                      V{k + 1} · {ver.label}
                    </option>
                  ))}
                </select>
              </label>
              <h3>{v.data.title}</h3>
              <p>
                {mode === "adult"
                  ? t("설정 {rev} · 검사 {n}개", {
                      rev: v.data.revision.slice(0, 6),
                      n: v.data.checks.filter(
                        (c) => c.revision === v.data.revision,
                      ).length,
                    })
                  : t("검사 {n}개", {
                      n: v.data.checks.filter(
                        (c) => c.revision === v.data.revision,
                      ).length,
                    })}
              </p>
              <ul className="config-summary">
                {configSummary(v.data.config, t).map((line, k) => (
                  <li
                    key={k}
                    className={
                      (i === 0 ? diff.removed : diff.added).includes(line)
                        ? i === 0
                          ? "diff-removed"
                          : "diff-added"
                        : undefined
                    }
                  >
                    {line}
                  </li>
                ))}
              </ul>
              <p>
                {t("예상:")} {v.data.prediction || t("아직 안 적었어요")}
              </p>
              <p className="preserve">
                {t("원문:")} {v.data.originalPrompt || t("아직 안 적었어요")}
              </p>
              <p className="preserve">
                {t("정리한 요청:")}{" "}
                {v.data.arrangedPrompt || t("아직 안 적었어요")}
              </p>
              <p>
                {t("수정 이유:")}{" "}
                {v.data.change.reason || t("아직 안 적었어요")}
              </p>
              {/* 설정 원문(영어 이름이 섞인 자료)은 일반 입문자 모드에서만 보여 준다. */}
              {mode === "adult" ? (
                <details>
                  <summary>{t("설정과 해당 검사 기록 자세히 보기")}</summary>
                  <pre>
                    {JSON.stringify(
                      {
                        설정: v.data.config,
                        검사: v.data.checks.filter(
                          (c) => c.revision === v.data.revision,
                        ),
                      },
                      null,
                      2,
                    )}
                  </pre>
                </details>
              ) : null}
            </div>
          ))}
        </div>
      </details>
    </>
  );
}
