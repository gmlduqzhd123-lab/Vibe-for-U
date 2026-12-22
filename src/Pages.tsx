import "./late.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { missions } from "./data";
import {
  kindNames,
  kinds,
  missionState,
  stageDone,
  workFinished,
} from "./model";
import type { Kind, Mission, MissionState, Work } from "./model";
import { Empty, Icon, Pill } from "./ui";
import { useViewState } from "./viewState";
import { StoragePanel } from "./storageHealth";
import { helloSticker } from "./adventureData";
import { SpeakButton } from "./Speak";
import { dateLocale, useLang, useT } from "./i18n";
import { localizeMission } from "./missionText";
import { BACKUP_EVENT, backupDue, snoozeBackup } from "./backupReminder";
import { recommend } from "./recommend";
import { diagnose } from "./diagnose";
export type Navigate = (path: string) => void;
export { RoleHome as Home } from "./RoleHome";
export function Missions({
  filter,
  works,
  go,
}: {
  filter?: string;
  works: Work[];
  go: Navigate;
}) {
  const valid = (kinds as string[]).includes(filter ?? "");
  const t = useT();
  const lang = useLang();
  const picks = useMemo(() => recommend(works), [works]);
  // 미션 찾기: 제목·목표 글로 찾고, 진행 상태로 걸러 본다.
  // 미션을 열었다가 뒤로 돌아와도 찾던 낱말과 고른 상태가 남는다.
  const [find, setFind] = useViewState("missions", { query: "", state: "all" });
  const query = find.query;
  const state = missionStates.some(([id]) => id === find.state)
    ? (find.state as MissionState)
    : "all";
  const setQuery = (query: string) => setFind({ query });
  const setState = (state: MissionState | "all") => setFind({ state });
  const shown = missions
    .map((m) => localizeMission(m, lang))
    .filter((m) => !valid || m.kind === filter)
    .map((m) => ({ m, state: missionState(m.id, works) }))
    .filter(
      (x) =>
        (state === "all" || x.state === state) &&
        missionMatches(x.m, query, t(kindNames[x.m.kind])),
    );
  // 미션 묶음: 하던 종류와 추천하는 종류만 펼치고 나머지는 접어 둔다. 찾거나 걸러 볼 때는 모두 펼친다.
  const searching = Boolean(query.trim()) || state !== "all";
  const [openKinds, setOpenKinds] = useState(
    () =>
      new Set<Kind>([
        ...works.map((w) => w.kind),
        ...(picks[0] ? [picks[0].mission.kind] : []),
        ...(works.length ? [] : (["quiz"] as Kind[])),
      ]),
  );
  const card = ({ m, state: progress }: (typeof shown)[number]) => (
    <button
      className={`mission-card ${m.kind}`}
      key={m.id}
      onClick={() => go(`mission/${m.id}`)}
    >
      <div className="project-card-top">
        <Pill tone="paper">
          {t(kindNames[m.kind])} {m.order}
        </Pill>
        {m.id === "quiz-1" ? <Pill>{t("첫 미션 추천")}</Pill> : null}
        {m.id.startsWith("custom-") ? (
          <Pill tone="green">
            {t(m.by === "friend" ? "친구 미션" : "선생님 미션")}
          </Pill>
        ) : null}
        {m.learningError ? (
          <Pill tone="orange">{t("학습용 오류 포함")}</Pill>
        ) : null}
      </div>
      <h2>{m.title}</h2>
      <p>{m.goal}</p>
      <span className="muted small">
        {t("예상 → 실행 → {test} → 수정", { test: m.tests[0].label })}
      </span>
      <div className="mission-footer">
        <b>{t(missionStates.find(([id]) => id === progress)![1])}</b>
        <Icon name="arrow" />
      </div>
    </button>
  );
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">{t("한 번에 하나씩, 나의 속도로")}</span>
          <h1>{t("미션 공작대")}</h1>
          <p>
            {t("처음이라면 퀴즈 1부터. 문제를 찾는 연습은 퀴즈 3을 골라요.")}
          </p>
        </div>
        <div className="button-row">
          <button onClick={() => go("map")}>
            <Icon name="grid" />
            {t("나의 미션 지도")}
          </button>
          <button onClick={() => go("bughunt")}>
            {t("버그 탐정 무한 연습")}
          </button>
        </div>
      </div>
      {picks.length ? (
        <section className="mission-picks" aria-labelledby="picks-title">
          <h2 id="picks-title">{t("다음에 해 볼 미션")}</h2>
          <ul>
            {picks.map(({ mission, reason }) => {
              const m = localizeMission(mission, lang);
              return (
                <li key={m.id}>
                  <button onClick={() => go(`mission/${m.id}`)}>
                    <Icon name={m.kind} />
                    <span>
                      <b>
                        {t(kindNames[m.kind])} {m.order} · {m.title}
                      </b>
                      <small>{t(reason)}</small>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
      <div className="filter-row">
        {["all", ...kinds].map((k) => (
          <button
            className={(!valid && k === "all") || k === filter ? "active" : ""}
            key={k}
            onClick={() => go(k === "all" ? "missions/all" : `missions/${k}`)}
          >
            {k === "all"
              ? t("전체 {n}개").replace("{n}", String(missions.length))
              : t(kindNames[k as Kind])}
          </button>
        ))}
      </div>
      <div className="mission-find">
        <label className="field">
          <span>{t("미션 찾기")}</span>
          <input
            type="search"
            value={query}
            maxLength={40}
            placeholder={t("예: 점수, 반복, 줄 서기")}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label className="field">
          <span>{t("진행 상태")}</span>
          <select
            value={state}
            onChange={(e) => setState(e.target.value as MissionState | "all")}
          >
            <option value="all">{t("모든 상태")}</option>
            {missionStates.map(([id, label]) => (
              <option key={id} value={id}>
                {t(label)}
              </option>
            ))}
          </select>
        </label>
        <p role="status" className="muted small">
          {t("미션 {n}개를 보여 줘요.", { n: shown.length })}
        </p>
      </div>
      {shown.length ? null : (
        <Empty title={t("찾는 미션이 없어요")}>
          <p>
            {t("다른 낱말로 찾거나 진행 상태를 ‘모든 상태’로 바꿔 보세요.")}
          </p>
        </Empty>
      )}
      {valid ? (
        <div className="mission-grid">{shown.map(card)}</div>
      ) : (
        // 앱 종류별로 묶어 접고 펼친다. 묶음 이름 옆에 그 종류에서 기록을 마친 미션 수를 보여 준다.
        kinds
          .map((k) => ({ k, list: shown.filter((x) => x.m.kind === k) }))
          .filter((g) => g.list.length)
          .map(({ k, list }) => {
            const all = missions.filter((m) => m.kind === k);
            const done = all.filter(
              (m) => missionState(m.id, works) === "done",
            ).length;
            return (
              <details
                className="mission-group"
                key={k}
                open={searching || openKinds.has(k)}
                onToggle={(e) => {
                  // 찾는 중에는 모두 펼쳐 보여 주므로 접힘 상태를 바꾸지 않는다.
                  if (searching || e.currentTarget.open === openKinds.has(k))
                    return;
                  const next = new Set(openKinds);
                  if (e.currentTarget.open) next.add(k);
                  else next.delete(k);
                  setOpenKinds(next);
                }}
              >
                <summary>
                  <Icon name={k} />
                  <b>{t(kindNames[k])}</b>
                  <span className="muted small">
                    {t("기록 완료 {n} / {m}", { n: done, m: all.length })}
                  </span>
                  <progress
                    max={all.length}
                    value={done}
                    aria-label={t("{kind} 진행", { kind: t(kindNames[k]) })}
                  />
                </summary>
                <div className="mission-grid">{list.map(card)}</div>
              </details>
            );
          })
      )}
    </>
  );
}
export { missionState };
export type { MissionState };
export const missionStates: [MissionState, string][] = [
  ["new", "아직 시작하지 않음"],
  ["doing", "진행 중"],
  ["done", "끝낸 미션"],
];
// 띄어쓰기로 나눈 낱말이 모두 제목·목표·할 일·앱 종류 이름 가운데 어딘가에 있으면 찾은 것으로 본다.
const hasWords = (text: string, query: string) =>
  query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => text.toLowerCase().includes(word));
export function missionMatches(m: Mission, query: string, kindName = "") {
  return hasWords([m.title, m.goal, m.task, kindName].join(" "), query);
}
export function MissionDetail({
  mission: m,
  create,
  share,
}: {
  mission: Mission;
  create: (m: Mission, normal?: boolean) => void;
  share: (text: string) => void;
}) {
  const t = useT();
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">
            {t(kindNames[m.kind])} · {t("미션 {n}", { n: m.order })}
          </span>
          <h1>{m.title}</h1>
          <p>{m.goal}</p>
        </div>
      </div>
      <div className="detail-layout">
        <div className="panel">
          <Pill tone={m.learningError ? "orange" : "green"}>
            {t(
              m.learningError
                ? "학습용 오류가 있는 시작 작품"
                : "정상 규칙으로 시작하는 작품",
            )}
          </Pill>
          <h2>{t("이번에는 이렇게 해 봐요")}</h2>
          <p>{m.guide}</p>
          <SpeakButton
            text={`${m.title}. ${m.goal} ${m.guide} ${t("먼저 예상하기")}. ${m.prediction}`}
            label={t("미션 안내 듣기")}
          />
          <h3>{t("먼저 예상하기")}</h3>
          <p>{m.prediction}</p>
          <h3>{t("검사할 것")}</h3>
          {m.tests.map((t) => (
            <div className="check-summary" key={t.label}>
              <Icon name="check" />
              <div>
                <b>{t.label}</b>
                <p>{t.expected}</p>
              </div>
            </div>
          ))}
          <details className="hint mission-more">
            <summary>{t("완료 기준과 마무리 질문 미리 보기")}</summary>
            <h3>{t("완료 기준")}</h3>
            <p>{m.completion}</p>
            <h3>{t("마무리 질문")}</h3>
            <p>{m.closing}</p>
          </details>
        </div>
        <aside className="panel mission-start">
          <span className={`project-icon ${m.kind}`}>
            <Icon name={m.kind} size={40} />
          </span>
          <h2>{t("생각할 준비 됐나요?")}</h2>
          <p>
            {t(
              "여기서는 준비된 코드와 규칙을 바꿔요. 자유로운 요청문 자체를 코드로 실행하지 않아요.",
            )}
          </p>
          <button className="primary full" onClick={() => create(m)}>
            {t("이 미션 시작하기")} <Icon name="arrow" />
          </button>
          <details className="hint mission-more">
            <summary>{t("다른 방법으로 시작하기")}</summary>
            <p className="small">
              {t(
                "오류가 없는 정상 규칙으로 새 작품을 만들어, 내 마음대로 꾸며 볼 수 있어요.",
              )}
            </p>
            <button className="full" onClick={() => create(m, true)}>
              {t("정상 규칙의 새 작품 만들기")}
            </button>
          </details>
          <button
            className="text-button"
            onClick={() =>
              share(`${location.href.split("#")[0]}#/mission/${m.id}`)
            }
          >
            <Icon name="copy" />
            {t("같은 미션 링크 복사")}
          </button>
          <p className="small muted">
            {t(
              "링크에는 미션 번호만 들어가요. 내 학습 기록은 공유되지 않아요.",
            )}
          </p>
        </aside>
      </div>
    </>
  );
}
// 작품 선반: 작품이 이만큼 모이면 찾기·종류·정렬을 보여 주고, 한 번에 이만큼씩 그린다.
export const LIBRARY_FIND_FROM = 7;
export const LIBRARY_PAGE = 24;
export const workSorts: [string, string][] = [
  ["recent", "최근에 고친 순"],
  ["old", "오래된 순"],
  ["name", "이름순"],
];
// 띄어쓰기로 나눈 낱말이 모두 작품 이름·앱 종류 이름 가운데 어딘가에 있으면 찾은 것으로 본다.
export function workMatches(w: Work, query: string, kindName = "") {
  return hasWords(`${w.draft.title} ${kindName}`, query);
}
export function sortWorks(works: Work[], sort: string) {
  const byRecent = (a: Work, b: Work) => b.updatedAt.localeCompare(a.updatedAt);
  return [...works].sort(
    sort === "name"
      ? (a, b) =>
          a.draft.title.localeCompare(b.draft.title, "ko", { numeric: true }) ||
          byRecent(a, b)
      : sort === "old"
        ? (a, b) => byRecent(b, a)
        : byRecent,
  );
}
export function Library({
  works,
  go,
  exportAll,
  importFile,
  remove,
  duplicate,
  nextUser,
  clearAll,
  hiddenCount,
  reveal,
  message,
}: {
  works: Work[];
  go: Navigate;
  exportAll: () => void;
  importFile: () => void;
  remove: (w: Work) => void;
  duplicate: (w: Work) => void;
  nextUser: () => void;
  clearAll: () => void;
  hiddenCount: number;
  reveal: () => void;
  message: (s: string) => void;
}) {
  const t = useT();
  const lang = useLang();
  // 백업하거나(BACKUP_EVENT) 작품이 바뀌면 다시 센다.
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const bump = () => setTick((n) => n + 1);
    addEventListener(BACKUP_EVENT, bump);
    return () => removeEventListener(BACKUP_EVENT, bump);
  }, []);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const reminder = useMemo(() => backupDue(works), [works, tick]);
  // 작품이 많아지면 찾기·종류·정렬을 보여 주고, 한 번에 24개씩만 그린다(작품 1,000개에서도 바로 열리게).
  // 찾던 조건과 펼친 개수는 작품을 열었다가 돌아와도 남는다.
  const [find, setFind] = useViewState("library", {
    query: "",
    kind: "all",
    sort: "recent",
    shown: LIBRARY_PAGE,
  });
  const usedKinds = kinds.filter((k) => works.some((w) => w.kind === k));
  // 그 종류의 작품이 이제 없으면(모두 지웠거나 값이 깨졌으면) 모든 종류로 본다.
  const kind = (usedKinds as string[]).includes(find.kind) ? find.kind : "all";
  // 앱 종류 이름은 화면 언어의 번역표가 도착하면 바뀌므로, 이름 자체를 다시 계산할 조건으로 둔다.
  const names = kinds.map((k) => t(kindNames[k])).join("|");
  const found = useMemo(() => {
    const name = names.split("|");
    return sortWorks(
      works.filter(
        (w) =>
          (kind === "all" || w.kind === kind) &&
          workMatches(w, find.query, name[kinds.indexOf(w.kind)]),
      ),
      find.sort,
    );
  }, [works, kind, find.query, find.sort, names]);
  const finding = Boolean(find.query.trim()) || kind !== "all";
  const page = found.slice(0, Math.max(LIBRARY_PAGE, find.shown));
  const findInput = useRef<HTMLInputElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  // 조건을 지우면 단추가 사라지므로 초점을 찾기 칸으로 옮긴다.
  const clearFind = () => {
    setFind({ query: "", kind: "all", shown: LIBRARY_PAGE });
    findInput.current?.focus();
  };
  // 더 보기를 누르면 새로 나온 첫 작품으로 초점을 옮긴다(단추가 사라져도 초점을 잃지 않게).
  const focusCard = useRef(-1);
  useEffect(() => {
    if (focusCard.current < 0) return;
    const cards = grid.current?.querySelectorAll<HTMLElement>(".work-card");
    cards?.item(focusCard.current)?.querySelector("button")?.focus();
    focusCard.current = -1;
  }, [page.length]);
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">{t("한 번의 완성보다, 쌓이는 변화")}</span>
          <h1>{t("내 작품 선반")}</h1>
          <p>{t("자동 저장된 편집본과 직접 남긴 수정 버전을 다시 만나요.")}</p>
        </div>
        <div className="button-row">
          <button onClick={() => go("peer")}>{t("친구 작품 검사하기")}</button>
          <button onClick={importFile}>
            <Icon name="folder" />
            {t("파일 가져오기")}
          </button>
          {/* 자주 쓰지 않는 것은 한 메뉴로 묶어, 작품이 먼저 눈에 들어오게 한다. */}
          <details className="more-menu">
            <summary>{t("더 보기")}</summary>
            <div className="more-menu-items">
              <button disabled={works.length < 2} onClick={() => go("compare")}>
                {t("작품 나란히 비교")}
              </button>
              <button onClick={() => go("growth")}>
                <Icon name="print" />
                {t("학기말 성장 포트폴리오")}
              </button>
              <button disabled={!works.length} onClick={exportAll}>
                <Icon name="download" />
                {t("목록 백업")}
              </button>
            </div>
          </details>
        </div>
      </div>
      <StickerShelf works={works} />
      <div className="note">
        <Icon name="shield" />
        {t(
          "현재 기기와 브라우저에 저장돼요. 다른 기기에서 이어 하려면 파일로 내보내세요. 공용 기기의 기록은 개인별로 비밀 보호되지 않아요.",
        )}
      </div>
      {reminder.due ? (
        <div className="warning backup-reminder" role="status">
          <p>
            <b>
              {t("작품 {n}개가 마지막 백업 뒤에 바뀌었어요.", {
                n: reminder.changed,
              })}
            </b>{" "}
            {t(
              "기기에 따라 오래 열지 않으면 기록이 지워질 수 있어요(예: iPad Safari는 7일). 목록 백업으로 파일을 받아 두세요.",
            )}
          </p>
          <div className="button-row">
            <button className="primary" onClick={exportAll}>
              <Icon name="download" />
              {t("지금 목록 백업")}
            </button>
            <button className="text-button" onClick={() => snoozeBackup()}>
              {t("오늘은 그만 보기")}
            </button>
          </div>
        </div>
      ) : null}
      {hiddenCount ? (
        <div className="warning">
          {t("이전 사용자의 작품 {n}개는 이어서 학습에 연결하지 않았어요.", {
            n: hiddenCount,
          })}{" "}
          <button onClick={reveal}>
            {t("공용 기기 기록을 명시적으로 열기")}
          </button>
        </div>
      ) : null}
      {works.length >= LIBRARY_FIND_FROM ? (
        <div className="mission-find work-find">
          <label className="field">
            <span>{t("작품 찾기")}</span>
            <input
              ref={findInput}
              type="search"
              value={find.query}
              maxLength={40}
              placeholder={t("예: 작품 이름, 퀴즈")}
              onChange={(e) =>
                setFind({ query: e.target.value, shown: LIBRARY_PAGE })
              }
            />
          </label>
          <label className="field">
            <span>{t("앱 종류")}</span>
            <select
              value={kind}
              onChange={(e) =>
                setFind({ kind: e.target.value, shown: LIBRARY_PAGE })
              }
            >
              <option value="all">{t("모든 종류")}</option>
              {usedKinds.map((k) => (
                <option key={k} value={k}>
                  {t(kindNames[k])}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>{t("정렬")}</span>
            <select
              value={find.sort}
              onChange={(e) => setFind({ sort: e.target.value })}
            >
              {workSorts.map(([id, label]) => (
                <option key={id} value={id}>
                  {t(label)}
                </option>
              ))}
            </select>
          </label>
          {finding ? (
            <button onClick={clearFind}>{t("조건 지우기")}</button>
          ) : null}
          <p role="status" className="muted small">
            {t("작품 {n}개 가운데 {m}개를 찾았어요.", {
              n: works.length,
              m: found.length,
            })}
          </p>
        </div>
      ) : null}
      {page.length ? (
        <>
          <div className="work-grid" ref={grid}>
            {page.map((w) => (
              <article className="panel work-card" key={w.id}>
                <div className="project-card-top">
                  <span className={`project-icon ${w.kind}`}>
                    <Icon name={w.kind} />
                  </span>
                  <Pill tone={w.adventureDone ? "green" : "paper"}>
                    {w.adventureDone
                      ? t("모험 완료")
                      : t("{n} / 5단계 기록", {
                          n: stageDone(w.draft).filter(Boolean).length,
                        })}
                  </Pill>
                </div>
                <h2>{w.draft.title || t("제목 없는 작품")}</h2>
                <p>
                  {t(kindNames[w.kind])} ·{" "}
                  {t("버전 {n}개", { n: w.versions.length })}
                </p>
                <small>
                  {t("최근 수정")}{" "}
                  {new Date(w.updatedAt).toLocaleString(dateLocale(lang))}
                </small>
                <div className="button-row">
                  <button
                    className="primary"
                    onClick={() => go(`work/${w.id}/0`)}
                  >
                    {t("작품 열기")}
                  </button>
                  <button onClick={() => go(`portfolio/${w.id}`)}>
                    {t("포트폴리오")}
                  </button>
                  <button
                    aria-label={t("{title} 복사본 만들기", {
                      title: w.draft.title,
                    })}
                    onClick={() => duplicate(w)}
                  >
                    {t("복사본")}
                  </button>
                  <button
                    className="danger-text"
                    aria-label={t("{title} 삭제", { title: w.draft.title })}
                    onClick={() => remove(w)}
                  >
                    <Icon name="trash" />
                    {t("삭제")}
                  </button>
                </div>
              </article>
            ))}
          </div>
          {found.length > page.length ? (
            <div className="button-row work-more">
              <button
                onClick={() => {
                  focusCard.current = page.length;
                  setFind({ shown: page.length + LIBRARY_PAGE });
                }}
              >
                {t("작품 {n}개 더 보기", {
                  n: Math.min(LIBRARY_PAGE, found.length - page.length),
                })}
              </button>
              <span className="muted small">
                {t("{n}개 가운데 {m}개를 보고 있어요.", {
                  n: found.length,
                  m: page.length,
                })}
              </span>
            </div>
          ) : null}
        </>
      ) : works.length ? (
        <Empty title={t("찾는 작품이 없어요")}>
          <p>{t("다른 낱말로 찾거나 조건을 지워 보세요.")}</p>
          <button onClick={clearFind}>{t("조건 지우기")}</button>
        </Empty>
      ) : (
        <Empty title={t("첫 생각을 담을 빈 선반이에요")}>
          <p>
            {t(
              "미션 하나를 골라 작품을 만들어 보세요. 백업 파일이 있다면 가져올 수도 있어요.",
            )}
          </p>
          <button className="primary" onClick={() => go("missions")}>
            {t("미션 고르기")} <Icon name="arrow" />
          </button>
        </Empty>
      )}
      <StoragePanel message={message} />
      <div className="shared-device panel">
        <div>
          <h2>{t("공용 기기 정리")}</h2>
          <p>
            {t(
              "다음 사용자는 이전 기록을 자동으로 이어받지 않아요. 삭제 전에는 파일 백업을 선택할 수 있어요.",
            )}
          </p>
          <details className="hint">
            <summary>{t("가져올 수 있는 파일의 크기")}</summary>
            <small>
              {t(
                "가져오기: JSON 2MB 이하 · 한 파일 최대 50작품 · 작품당 버전 30개 · 문항 20개 · 장면 24개 · 글 4,000자",
              )}
            </small>
          </details>
        </div>
        <div className="button-row">
          <button className="primary" onClick={() => go("wrapup")}>
            {t("수업 끝 정리 도우미")}
          </button>
          <button onClick={nextUser}>{t("다음 사용자 시작")}</button>
          <button className="danger-text" onClick={clearAll}>
            {t("이 앱의 데이터 전체 삭제")}
          </button>
        </div>
      </div>
    </>
  );
}

// 내 스티커 판: 다섯 단계를 끝낸 미션마다 스티커가 붙는다. 버그를 고친 작품은 탐정 배지, 달성한 도전 과제는 별이 된다.
// 순위나 점수가 아니라 내가 한 일을 한눈에 보는 곳이다.
export function stickers(works: Work[]) {
  // 모험 모드로 끝냈거나 공작소에서 다섯 단계를 모두 기록한 미션
  const done = missions.filter((m) =>
    works.some((w) => w.missionId === m.id && workFinished(w)),
  );
  const detective = works.filter(
    (w) =>
      diagnose(w.versions[0]?.data.config ?? w.draft.config).length > 0 &&
      diagnose(w.draft.config).length === 0,
  ).length;
  const stars = works.reduce((n, w) => n + (w.challengesMet?.length ?? 0), 0);
  return { done, detective, stars };
}
function StickerShelf({ works }: { works: Work[] }) {
  const t = useT();
  const lang = useLang();
  const { done, detective, stars } = stickers(works);
  // 첫 모험을 끝까지 했으면(건너뛰지 않았으면) 그 스티커도 판에 붙는다.
  const hello = helloSticker();
  return (
    <section className="panel sticker-shelf" aria-labelledby="sticker-title">
      <h2 id="sticker-title">{t("내 스티커 판")}</h2>
      {done.length || hello ? (
        <ul className="sticker-list">
          {hello ? (
            <li className="quiz">
              <Icon name="quiz" size={22} />
              <span>{t("첫 모험 스티커")}</span>
            </li>
          ) : null}
          {done.map((m) => (
            <li key={m.id} className={m.kind}>
              <Icon name={m.kind} size={22} />
              <span>{localizeMission(m, lang).title}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p>
          {t(
            "아직 스티커가 없어요. 미션 하나를 끝까지 하면 여기에 스티커가 붙어요!",
          )}
        </p>
      )}
      <p className="sticker-count">
        <span>{t("미션 스티커 {n}개", { n: done.length })}</span>
        <span>{t("버그 탐정 배지 {n}개", { n: detective })}</span>
        <span>{t("도전 별 {n}개", { n: stars })}</span>
      </p>
    </section>
  );
}
