import "./late.css";
import { useSendGuard } from "./sendGuard";
import type { Feedback, Work } from "./model";
import { aiStatus, kindNames, stageDone, correctionPrompt } from "./model";
import { Icon, Pill } from "./ui";
import type { Navigate } from "./Pages";
import { configSummary, portfolioGaps, revisionLabel } from "./learning";
import { rubric } from "./lessonData";
import { ShareButton } from "./Share";
import { backupFiles, downloadText } from "./storage";
import { markBackedUp } from "./backupReminder";
import { standaloneHtml } from "./standalone";
import { levelNames } from "./classSummary";
import { dateLocale, useLang, useT } from "./i18n";
import { PairRecord } from "./Pair";
import { FamilyCard } from "./FamilyCard";
import { challenges } from "./challenges";
const hasAssessment = (f: Feedback | null) =>
  Boolean(f && (f.levels.some((l) => l > 0) || f.note.trim()));
export function Portfolio({
  work: w,
  go,
  exportWork,
  message = () => {},
}: {
  work: Work;
  go: Navigate;
  exportWork: () => void;
  message?: (s: string) => void;
}) {
  const t = useT();
  const guard = useSendGuard();
  const gaps = portfolioGaps(w);
  const lang = useLang();
  const text = (v: string) => v || t("아직 기록하지 않았어요.");
  const when = (at: string) => new Date(at).toLocaleString(dateLocale(lang));
  const status = (s: string) =>
    t(s === "pass" ? "확인됨" : s === "fail" ? "수정 필요" : "미확인");
  const d = w.draft;
  return (
    <>
      <div className="page-heading no-print">
        <div>
          <span className="eyebrow">{t("만든 결과와, 만들어 온 과정")}</span>
          <h1>{t("나의 과정 포트폴리오")}</h1>
          <p>{t("쓴 문장의 길이가 아닌, 생각과 검사의 근거를 모아요.")}</p>
        </div>
        <div className="button-row">
          <button onClick={() => go(`work/${w.id}/4`)}>
            {t("이어서 기록하기")}
          </button>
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
            title={d.title || t("뚝딱 작품")}
            message={message}
          />
          <button onClick={exportWork}>
            <Icon name="download" />
            {t("작품 파일")}
          </button>
          <button
            onClick={() =>
              guard([w], () => {
                // 보호자용 한 장만 인쇄한다(인쇄가 끝나면 원래대로).
                document.documentElement.dataset.print = "family";
                addEventListener(
                  "afterprint",
                  () => delete document.documentElement.dataset.print,
                  { once: true },
                );
                window.print();
              })
            }
          >
            <Icon name="print" />
            {t("보호자용 소개 한 장")}
          </button>
          <button className="primary" onClick={() => window.print()}>
            <Icon name="print" />
            {t("인쇄 / PDF 저장")}
          </button>
        </div>
      </div>
      <div className="family-sheet">
        <FamilyCard w={w} />
      </div>
      <section
        className="panel portfolio-gaps no-print"
        aria-labelledby="gaps-title"
      >
        <h2 id="gaps-title">
          {t("지금까지 {n} / 5단계를 기록했어요", {
            n: stageDone(d).filter(Boolean).length,
          })}
        </h2>
        {gaps.length ? <p>{t("여기를 더 채우면 좋아요.")}</p> : null}
        {gaps.length ? (
          <ul>
            {gaps.map((g, i) => (
              <li key={i}>
                <span>
                  {t(g.text, g.stage ? { stage: t(g.stage) } : undefined)}
                </span>
                <button onClick={() => go(`work/${w.id}/${g.step}`)}>
                  {t("채우러 가기")}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>{t("기록이 모두 채워졌어요. 인쇄하거나 파일로 보관해요.")}</p>
        )}
      </section>
      <article className="portfolio panel">
        <header>
          <Pill tone="green">
            {t(kindNames[w.kind])} · {t("과정 기록")}
          </Pill>
          <h1>{d.title || t("제목 없는 작품")}</h1>
          <p>
            {t(w.editingLabel)} · {when(w.updatedAt)}
          </p>
          <div className="badges">
            {stageDone(d).map((done, i) => (
              <Pill key={i} tone={done ? "green" : "paper"}>
                {t("{n}단계", { n: i + 1 })}{" "}
                {t(done ? "기록 완료" : "기록 남음")}
              </Pill>
            ))}
          </div>
        </header>
        <section>
          <h2>{t("01. 만들 앱과 처음 정한 요구사항")}</h2>
          <dl className="record-list">
            <div>
              <dt>{t("사용할 사람")}</dt>
              <dd>{text(d.promise.audience)}</dd>
            </div>
            <div>
              <dt>{t("해결할 문제")}</dt>
              <dd>{text(d.promise.problem)}</dd>
            </div>
            <div>
              <dt>{t("처음 정한 기능")}</dt>
              <dd>{text(w.versions[0].data.promise.features)}</dd>
            </div>
            <div>
              <dt>{t("처음 완료 조건")}</dt>
              <dd>{text(w.versions[0].data.promise.done)}</dd>
            </div>
            <div>
              <dt>{t("현재 완료 조건")}</dt>
              <dd>{text(d.promise.done)}</dd>
            </div>
            <div>
              <dt>{t("입력과 예외")}</dt>
              <dd>
                {text(d.promise.input)} / {text(d.promise.exceptions)}
              </dd>
            </div>
          </dl>
          <h3>{t("처음 쓴 요청문")}</h3>
          <p className="preserve">{text(d.originalPrompt)}</p>
          <h3>{t("정리한 요청문")}</h3>
          <p className="preserve">{text(d.arrangedPrompt)}</p>
        </section>
        <section>
          <h2>{t("02. 실행 전 예상")}</h2>
          <div className="prediction-compare">
            <div>
              <h3>{t("누르기 전에 예상한 것")}</h3>
              <p className="preserve">{text(d.prediction)}</p>
            </div>
            <div>
              <h3>{t("눌러 본 뒤")}</h3>
              {d.predictionCheck ? (
                <>
                  <Pill
                    tone={d.predictionCheck === "match" ? "green" : "orange"}
                  >
                    {t(
                      d.predictionCheck === "match"
                        ? "예상대로였어요"
                        : "예상과 달랐어요",
                    )}
                  </Pill>
                  <p className="preserve">{text(d.predictionNote ?? "")}</p>
                </>
              ) : (
                <p className="muted">{t("아직 표시하지 않았어요.")}</p>
              )}
            </div>
          </div>
          {d.runLog ? (
            <div className="run-log">
              <h3>{t("이렇게 눌러 봤어요")}</h3>
              {d.runLog.revision !== d.revision ? (
                <p className="small muted">
                  {t("지난 설정에서 남긴 기록이에요.")}
                </p>
              ) : null}
              <ol>
                {d.runLog.steps.map((x, i) => (
                  <li key={i}>
                    <b>{x.label}</b> → {x.state}
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
          <p>
            {t("현재 설정 실행 기록:")}{" "}
            {t(
              d.runRevision === d.revision
                ? "직접 버튼을 눌러 봄"
                : "현재 설정은 아직 실행하지 않음",
            )}
          </p>
        </section>
        <section>
          <h2>{t("03. 기대와 실제 · 검사 기록")}</h2>
          <p>
            {t(
              "자동 검사는 기본 연습 템플릿의 동작을 확인합니다. 직접 확인과 의견은 사용자가 기록한 내용입니다.",
            )}
          </p>
          {d.checks.length ? (
            <div
              className="table-scroll"
              tabIndex={0}
              role="region"
              aria-label={t("학습 검사 기록표 · 좌우 방향키로 이동해 읽기")}
            >
              <table>
                <thead>
                  <tr>
                    <th>{t("검사한 작품 / 출처")}</th>
                    <th>{t("검사와 기대")}</th>
                    <th>{t("실제 결과")}</th>
                    <th>{t("판정")}</th>
                  </tr>
                </thead>
                <tbody>
                  {d.checks.map((c) => (
                    <tr key={c.id}>
                      <td>
                        {revisionLabel(w, c.revision, t)}
                        <br />
                        {t(
                          c.source === "auto"
                            ? "자동 검사"
                            : c.source === "self"
                              ? "학습자 직접 확인"
                              : "친구·교사 의견",
                        )}
                      </td>
                      <td>
                        <b>{c.source === "auto" ? t(c.label) : c.label}</b>
                        <br />
                        {c.expected}
                      </td>
                      <td className="preserve">{text(c.actual)}</td>
                      <td>{status(c.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p>{t("아직 검사 기록이 없어요.")}</p>
          )}
        </section>
        <section>
          <h2>{t("04. 발견한 문제와 수정 · 재검사")}</h2>
          <p className="preserve">{correctionPrompt(d.change, t)}</p>
          <h3>{t("수정 전후 버전")}</h3>
          {w.versions.map((v, i) => (
            <div className="portfolio-version" key={v.id}>
              <h3>
                V{i + 1} · {v.label}
              </h3>
              <p>
                {t("저장한 이유:")} {v.reason}
              </p>
              <p>
                {t("수정 이유:")} {text(v.data.change.reason)}
              </p>
              <p>
                {t("해당 설정 검사:")}{" "}
                {v.data.checks
                  .filter((c) => c.revision === v.data.revision)
                  .map(
                    (c) =>
                      `${c.source === "auto" ? t(c.label) : c.label}: ${status(c.status)}`,
                  )
                  .join(" / ") || t("아직 안 적었어요")}
              </p>
              <ul className="config-summary">
                {configSummary(v.data.config, t).map((line, k) => (
                  <li key={k}>{line}</li>
                ))}
              </ul>
              <details className="no-print">
                <summary>{t("원본 설정 데이터 보기")}</summary>
                <pre>{JSON.stringify(v.data.config, null, 2)}</pre>
              </details>
            </div>
          ))}
        </section>
        <section>
          <h2>{t("05. 작동 원리와 새로운 과제에 적용")}</h2>
          <p className="preserve">{text(d.reflection)}</p>
          <h3>{t("도움받은 내용")}</h3>
          <p className="preserve">{text(d.help)}</p>
          <p>
            {t("미션 힌트:")}{" "}
            {w.hintsUsed
              ? t("{n}번째 힌트까지 열어 봄", { n: w.hintsUsed })
              : t("열어 보지 않음")}
          </p>
          {w.challengesMet?.length ? (
            <>
              <h3>{t("달성한 도전 과제")}</h3>
              <ul>
                {challenges[w.kind]
                  .filter((c) => w.challengesMet!.includes(c.id))
                  .map((c) => (
                    <li key={c.id}>{t(c.text)}</li>
                  ))}
              </ul>
            </>
          ) : null}
          {d.pair ? <PairRecord pair={d.pair} time={when} /> : null}
        </section>
        <section>
          <h2>{t("06. 실제 AI 제작 활동 (별도 기록)")}</h2>
          <Pill>{t(aiStatus(d.ai))}</Pill>
          <p>
            {t("사용 도구:")} {text(d.ai.tool)}
          </p>
          <p>
            {t("도움:")} {text(d.ai.help)}
          </p>
          <p>
            {t("실행 전 예상:")} {text(d.ai.expected)}
          </p>
          <p>
            {t("검사 기준:")} {text(d.ai.criteria)}
          </p>
          <p className="preserve">
            {t("실제 관찰:")} {text(d.ai.observation)}
          </p>
          <p>
            {t("사용자 판정:")}{" "}
            {t(
              d.ai.result === "unobserved"
                ? "미확인"
                : d.ai.result === "pass"
                  ? "기준 충족을 관찰함"
                  : "수정할 점을 관찰함",
            )}
          </p>
          <p className="preserve">
            {t("수정 요청:")} {text(d.ai.revisionPrompt)}
          </p>
          <small>
            {t(
              "요청문 복사 여부로 실제 AI 제작 완료를 판단하지 않으며, 외부 AI 코드를 자동으로 검증하지 않습니다.",
            )}
          </small>
        </section>
        {hasAssessment(w.feedback) || hasAssessment(w.selfAssessment) ? (
          <section className="teacher-feedback">
            <h2>{t("07. 과정 평가 · 나와 선생님")}</h2>
            <p className="small muted">
              {t(
                "작품 기록을 근거로 매긴 단계예요. 앱이 자동으로 매긴 점수가 아니에요.",
              )}
            </p>
            <div
              className="table-scroll"
              tabIndex={0}
              role="region"
              aria-label={t("과정 평가 비교표 · 좌우 방향키로 이동해 읽기")}
            >
              <table>
                <thead>
                  <tr>
                    <th>{t("관찰 항목")}</th>
                    <th>{t("나의 평가")}</th>
                    <th>{t("선생님의 평가")}</th>
                  </tr>
                </thead>
                <tbody>
                  {rubric.map((row, i) => (
                    <tr key={row[0]}>
                      <td>{t(row[0])}</td>
                      {[w.selfAssessment, w.feedback].map((f, k) => {
                        const level = f?.levels[i] ?? 0;
                        return (
                          <td key={k}>
                            <b>{t(levelNames[level])}</b>
                            {level ? (
                              <>
                                <br />
                                <small>{t(row[level])}</small>
                              </>
                            ) : null}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {w.selfAssessment?.note.trim() ? (
              <>
                <h3>{t("스스로 돌아보며 다음에 해 볼 것")}</h3>
                <p className="preserve">{w.selfAssessment.note}</p>
              </>
            ) : null}
            {w.feedback ? (
              <>
                <h3>{t("선생님 · 확인한 근거와 다음 도움")}</h3>
                <p className="preserve">{text(w.feedback.note)}</p>
                <p className="small muted">
                  {t("선생님 평가:")} {when(w.feedback.at)}
                </p>
              </>
            ) : null}
          </section>
        ) : null}
      </article>
    </>
  );
}
