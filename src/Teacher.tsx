import { MissionMaker } from "./MissionMaker";
import type { Work } from "./model";
import { useEffect, useState } from "react";
import { missions } from "./data";
import { lessonMissionIds, lessons, rubric } from "./lessonData";
import { kindNames } from "./model";
import type { Kind, Mission } from "./model";
import { Icon, Pill } from "./ui";
import { ClassReview } from "./ClassReview";
import { RubricEditor } from "./RubricEditor";
import { Observe } from "./Observe";
import { TranslationFix } from "./TranslationFix";
import type { Navigate } from "./Pages";
import { useLang, useT } from "./i18n";
import { localizeMission } from "./missionText";
const materialPath = (filename: string) =>
  `${import.meta.env.BASE_URL}materials/${filename}`;
const classroomDocuments = [
  {
    id: "teacher-guide",
    title: "교사용 사용 안내서",
    description: "앱 사용법, 차시별 시간표와 발문, 과정 평가, 저장·백업 안내",
    pages: 14,
    downloadName: "뚝딱_바이브_교사용_사용_안내서",
  },
  {
    id: "student-worksheets",
    title: "차시별 학생 활동지 전체",
    description:
      "1~8차시 예상·관찰·수정·재검사 기록지와 보충 차시(만약 규칙·분류하기 앱·반복 계산기) · 차시마다 앞뒤 2쪽",
    pages: 22,
    downloadName: "뚝딱_바이브_차시별_학생_활동지",
  },
  {
    id: "new-features-guide",
    title: "새 기능 수업 보충 안내",
    description:
      "패턴 그리기·쉬운 모드·친구 검사·자기 평가·수업 진행·맞춤 힌트·앱 파일·QR·화면 보기·선생님 미션 · 친구 검사 기록지 1쪽",
    pages: 6,
    downloadName: "뚝딱_바이브_새_기능_수업_보충_안내",
  },
  {
    id: "student-worksheets-en",
    title: "학생 활동지 영어판 (Student worksheets in English)",
    description:
      "1~8차시와 보충 차시(만약 규칙·분류하기 앱·반복 계산기) 활동지를 같은 배치로 옮긴 영어판 · 영어 화면으로 배우는 학생용",
    pages: 22,
    downloadName: "Ttukttak_Vibe_student_worksheets_EN",
  },
  {
    id: "teacher-guide-en",
    title: "교사용 안내서 영어판 (Teacher guide in English)",
    description:
      "14쪽 안내서를 같은 배치로 옮긴 영어판 · 영어로 수업하는 교사용",
    pages: 14,
    downloadName: "Ttukttak_Vibe_teacher_guide_EN",
  },
  {
    id: "new-features-guide-en",
    title: "새 기능 보충 안내 영어판 (New features supplement in English)",
    description: "6쪽 보충 안내의 영어판",
    pages: 6,
    downloadName: "Ttukttak_Vibe_new_features_guide_EN",
  },
];
export function Teacher({
  create,
  go,
  copy,
  message,
  works,
}: {
  works: Work[];
  create: (m: Mission) => void;
  go: Navigate;
  copy: (text: string) => void;
  message: (s: string) => void;
}) {
  const t = useT();
  const lang = useLang();
  const [tab, setTab] = useState("lessons");
  const [cardKind, setCardKind] = useState<Kind | "all">("all");
  const lessonMissions = lessonMissionIds;
  const classroomCards: { kind: Kind; action: string; expected: string }[] = [
    {
      kind: "quiz",
      action: "같은 정답을 세 번 누르기",
      expected: "한 문제의 점수는 한 번만 반영된다.",
    },
    {
      kind: "quiz",
      action: "마지막 문제까지 풀기",
      expected: "마지막 문제 뒤에 최종 점수와 결과가 나온다.",
    },
    {
      kind: "quiz",
      action: "다시 시작하기",
      expected: "점수 0점·첫 문제·답하지 않은 상태로 돌아간다.",
    },
    {
      kind: "story",
      action: "두 갈림길 모두 가 보기",
      expected: "각 선택이 의도한 장면으로 연결되고 모든 결말에 도달한다.",
    },
    {
      kind: "story",
      action: "처음으로 돌아가기",
      expected: "시작 장면으로 돌아가고 지나온 길이 비워진다.",
    },
    {
      kind: "timer",
      action: "시작을 연속으로 누르기",
      expected: "타이머 하나만 실행되고 시간이 두 배로 줄지 않는다.",
    },
    {
      kind: "timer",
      action: "일시정지 후 기다렸다가 재개하기",
      expected: "멈춘 동안 남은 시간이 유지되고 그 지점부터 이어진다.",
    },
    {
      kind: "timer",
      action: "0초가 된 뒤 기다리기",
      expected: "0초보다 작아지지 않고 종료 안내가 한 번 나온다.",
    },
    {
      kind: "timer",
      action: "초기화한 다음 다시 시작하기",
      expected: "설정한 시간·정지 상태로 돌아간 뒤 다시 실행된다.",
    },
    {
      kind: "pattern",
      action: "그리기 전에 모양을 예상하고 모두 그리기",
      expected: "명령 순서대로 칸이 칠해지고 목표 모양과 같다.",
    },
    {
      kind: "pattern",
      action: "한 칸씩 그리며 위치 기록하기",
      expected: "이동할 때마다 현재 위치가 한 칸씩 바뀐다.",
    },
    {
      kind: "pattern",
      action: "판 끝에 닿은 뒤에도 그리기",
      expected: "판 끝에서 멈추고 반대편 칸을 칠하지 않는다.",
    },
  ];
  useEffect(() => {
    let closed: HTMLDetailsElement[] = [];
    const expand = () => {
      closed = Array.from(
        document.querySelectorAll<HTMLDetailsElement>(".lesson:not([open])"),
      );
      closed.forEach((d) => {
        d.open = true;
      });
    };
    const restore = () => {
      closed.forEach((d) => {
        d.open = false;
      });
      closed = [];
    };
    window.addEventListener("beforeprint", expand);
    window.addEventListener("afterprint", restore);
    return () => {
      window.removeEventListener("beforeprint", expand);
      window.removeEventListener("afterprint", restore);
      restore();
    };
  }, []);
  return (
    <>
      <div className="page-heading">
        <div>
          <span className="eyebrow">{t("모두에게 열린 학습 자료")}</span>
          <h1>{t("교사 자료실")}</h1>
          <p>{t("40분 × 8차시. 아이의 생각과 검사 과정을 함께 살펴보세요.")}</p>
          {lang !== "ko" ? (
            <p className="note" lang="en">
              {t(
                "인쇄용 교사 자료는 한국어로 되어 있어요. 학생 활동지는 영어판도 있어요.",
              )}
            </p>
          ) : null}
        </div>
        <button onClick={() => window.print()}>
          <Icon name="print" />
          {t("화면 안내 인쇄")}
        </button>
      </div>
      <div className="note">
        {t(
          "공개 학습 자료예요. 모드 선택은 교사 인증이나 접근 통제가 아니에요. 3~4학년은 선택 카드와 짝 활동을 활용해 주세요.",
        )}
      </div>
      <div className="filter-row no-print">
        {[
          ["lessons", "8차시 수업 안내"],
          ["cards", "검사표 · 짝 활동"],
          ["rubric", "과정 평가표"],
          ["class", "학급 작품 모으기"],
          ["examples", "시범 작품"],
          ["maker", "미션 만들기"],
          ["english", "영어 번역 고치기"],
        ].map(([k, label]) => (
          <button
            key={k}
            className={tab === k ? "active" : ""}
            onClick={() => setTab(k)}
          >
            {t(label)}
          </button>
        ))}
      </div>
      {tab === "lessons" ? (
        <>
          <div className="note flow-note no-print">
            <b>{t("진행 순서 안내")}</b>{" "}
            {t(
              "어린이·쉬운 모드는 먼저 눌러 보고 고친 뒤 적는 순서가 기본이에요. 활동지(1→5단계)와 함께 수업할 때는 학생 기기의 화면 위쪽 ‘화면 보기’에서 ‘활동지 순서로 하기’를 켜 주세요. 기록은 어느 순서로 해도 같은 다섯 단계로 남아요.",
            )}
          </div>
          <section
            className="panel classroom-materials no-print"
            aria-labelledby="classroom-materials-title"
          >
            <div className="materials-heading">
              <div>
                <h2 id="classroom-materials-title">
                  {t("수업 자료 내려받기")}
                </h2>
                <p>
                  {t(
                    "초등 5~6학년 기준 · 40분씩 8차시 · PDF로 인쇄하고 Word로 수정하세요.",
                  )}
                </p>
              </div>
              <a
                className="resource-link"
                href={materialPath("classroom-materials.zip")}
                download="뚝딱_바이브_8차시_수업자료.zip"
              >
                <Icon name="download" size={17} /> {t("모두 받기 · ZIP")}
              </a>
            </div>
            <div className="materials-grid">
              {classroomDocuments.map((document) => (
                <article className="material-card" key={document.id}>
                  <span className="material-pages">
                    {t("{n}쪽 · PDF / Word", { n: document.pages })}
                  </span>
                  <h3>{t(document.title)}</h3>
                  <p>{t(document.description)}</p>
                  <div className="button-row">
                    <a
                      className="resource-link primary"
                      href={materialPath(`${document.id}.pdf`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("{title} PDF 열기 (새 탭)", {
                        title: t(document.title),
                      })}
                    >
                      {t("PDF 열기")} <Icon name="arrow" size={15} />
                    </a>
                    <a
                      className="resource-link"
                      href={materialPath(`${document.id}.pdf`)}
                      download={`${document.downloadName}.pdf`}
                      aria-label={t("{title} PDF 내려받기", {
                        title: t(document.title),
                      })}
                    >
                      <Icon name="download" size={15} /> {t("PDF 내려받기")}
                    </a>
                    <a
                      className="resource-link"
                      href={materialPath(`${document.id}.docx`)}
                      download={`${document.downloadName}.docx`}
                      aria-label={t("{title} Word 수정본 내려받기", {
                        title: t(document.title),
                      })}
                    >
                      {t("Word 수정본")}
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className="materials-help">
              {t(
                "오늘 쓸 활동지만 필요하면 아래 차시를 펼쳐 받으세요. 한 면당 한 쪽으로 인쇄하고, 양면 인쇄는 긴 쪽 넘김을 선택하세요. 6차시 외부 AI 도구는 교사·성인이 조작해요.",
              )}
            </p>
          </section>
          <div className="lessons">
            {lessons.map((l, i) => (
              <details className="panel lesson" key={l.title} open={i === 0}>
                <summary>
                  <span className="lesson-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2>{t(l.title)}</h2>
                    <span>{t(l.goal)}</span>
                  </div>
                  <Icon name="chevron" />
                </summary>
                <div className="lesson-body">
                  <div className="lesson-actions no-print">
                    <b>
                      {t("이 차시에 연결한 미션 · {title}", {
                        title: localizeMission(
                          missions.find((m) => m.id === lessonMissions[i])!,
                          lang,
                        ).title,
                      })}
                    </b>
                    <div className="button-row">
                      <button
                        onClick={() => go(`mission/${lessonMissions[i]}`)}
                      >
                        {t("미션 안내 열기")} <Icon name="arrow" size={16} />
                      </button>
                      <button
                        onClick={() =>
                          go(`present/${lessonMissions[i]}/${i + 1}`)
                        }
                      >
                        <Icon name="play" size={16} />
                        {t("수업 진행 화면")}
                      </button>
                      <button onClick={() => go(`kit/${i + 1}`)}>
                        <Icon name="print" size={16} />
                        {t("수업 키트 한 장 인쇄")}
                      </button>
                      <button
                        onClick={() =>
                          copy(
                            `${location.href.split("#")[0]}#/mission/${lessonMissions[i]}`,
                          )
                        }
                      >
                        <Icon name="copy" size={16} />
                        {t("학생용 미션 주소 복사")}
                      </button>
                    </div>
                    <small>
                      {t(
                        "주소에는 미션만 들어가요. 학생의 기록은 각자 기기에 남아요.",
                      )}
                    </small>
                    <div className="lesson-worksheet">
                      <b>{t("{n}차시 학생 활동지 · 앞뒤 2쪽", { n: i + 1 })}</b>
                      <div className="button-row">
                        <a
                          className="resource-link"
                          href={materialPath(
                            `student-lesson-${String(i + 1).padStart(2, "0")}.pdf`,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={t(
                            "{n}차시 학생 활동지 PDF 열기 (새 탭)",
                            {
                              n: i + 1,
                            },
                          )}
                        >
                          {t("활동지 PDF 열기")} <Icon name="arrow" size={15} />
                        </a>
                        <a
                          className="resource-link"
                          href={materialPath(
                            `student-lesson-${String(i + 1).padStart(2, "0")}.pdf`,
                          )}
                          download={`뚝딱_바이브_${i + 1}차시_학생_활동지.pdf`}
                          aria-label={t("{n}차시 학생 활동지 내려받기", {
                            n: i + 1,
                          })}
                        >
                          <Icon name="download" size={15} />{" "}
                          {t("활동지 내려받기")}
                        </a>
                      </div>
                    </div>
                  </div>
                  <p>
                    <b>{t("준비물")}</b> {t(l.materials)}
                  </p>
                  <div className="lesson-schedule">
                    <div>
                      <Pill>{t("도입 5분")}</Pill>
                      <p>{t(l.intro)}</p>
                    </div>
                    <div>
                      <Pill tone="green">{t("전개 30분")}</Pill>
                      <p>{t(l.activity)}</p>
                    </div>
                    <div>
                      <Pill tone="orange">{t("정리 5분")}</Pill>
                      <p>{t(l.close)}</p>
                    </div>
                  </div>
                  <p>
                    <b>{t("교사 발문")}</b> “{t(l.question)}”
                  </p>
                  <p>
                    <b>{t("관찰 기준")}</b> {t(l.observe)}
                  </p>
                  <p>
                    <b>{t("기기 문제 대안")}</b> {t(l.fallback)}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </>
      ) : null}
      {tab === "cards" ? (
        <div className="panel printable">
          <h2>{t("짝 활동 · 역할을 바꿔요")}</h2>
          <p>
            {t(
              "운전자: 버튼을 누르고 규칙을 수정해요. 관찰자: 실행 전에 예상하고, 결과와 이유를 적어요.",
            )}
          </p>
          <p>
            {t(
              "10분마다 역할을 교대해요. 먼저 답을 알려 주기보다 “어떻게 검사할까?”를 물어보세요.",
            )}
          </p>
          <h2>{t("인쇄용 검사 카드")}</h2>
          <label className="field no-print">
            <span>{t("검사표 프로젝트")}</span>
            <select
              value={cardKind}
              onChange={(e) => setCardKind(e.target.value as Kind | "all")}
            >
              <option value="all">{t("모든 프로젝트")}</option>
              <option value="quiz">{t("퀴즈")}</option>
              <option value="story">{t("갈림길 이야기")}</option>
              <option value="timer">{t("타이머")}</option>
              <option value="pattern">{t("패턴 그리기")}</option>
            </select>
          </label>
          <p>
            {t(
              "기대한 결과는 정상 규칙의 예시예요. 작품의 약속에 맞게 조정해서 사용하고, 실제 결과는 직접 관찰한 뒤 적어 주세요.",
            )}
          </p>
          <div
            className="table-scroll"
            tabIndex={0}
            role="region"
            aria-label={t("검사표 · 좌우 방향키로 이동해 읽기")}
          >
            <table>
              <thead>
                <tr>
                  <th>{t("검사 행동")}</th>
                  <th>{t("기대한 결과")}</th>
                  <th>{t("실제 결과 / 판정")}</th>
                </tr>
              </thead>
              <tbody>
                {classroomCards
                  .filter((c) => cardKind === "all" || c.kind === cardKind)
                  .map((c) => (
                    <tr key={c.action}>
                      <td>
                        <small>{t(kindNames[c.kind])}</small>
                        <br />
                        {t(c.action)}
                      </td>
                      <td>{t(c.expected)}</td>
                      <td className="write-space">
                        {t("실제: __________________")}
                        <br />
                        {t("□ 확인 □ 수정 필요 □ 미확인")}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <h3>{t("수정과 재검사")}</h3>
          <p>{t("발생 상황: _____________________")}</p>
          <p>{t("바꾼 규칙과 이유: _____________________")}</p>
          <p>{t("같은 행동으로 다시 검사한 결과: _____________________")}</p>
          <p>{t("친구의 관찰 의견: _____________________")}</p>
        </div>
      ) : null}
      {tab === "rubric" ? (
        <div className="panel printable">
          <h2>{t("과정 평가표")}</h2>
          <p>
            {t(
              "프롬프트 길이, 코드 줄 수, 장식의 양으로 이해도를 평가하지 않습니다. 실제 기록과 설명을 근거로 단계와 의견을 적습니다.",
            )}
          </p>
          <div
            className="table-scroll"
            tabIndex={0}
            role="region"
            aria-label={t("과정 평가표 · 좌우 방향키로 이동해 읽기")}
          >
            <table>
              <thead>
                <tr>
                  {[
                    "관찰 항목",
                    "시작 단계",
                    "수행 단계",
                    "설명·적용 단계",
                  ].map((h) => (
                    <th key={h}>{t(h)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rubric.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i}>{t(cell)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            {t(
              "확인한 근거 / 다음 도움: _____________________________________",
            )}
          </p>
        </div>
      ) : null}
      {tab === "rubric" ? <RubricEditor message={message} /> : null}
      {tab === "rubric" ? <Observe message={message} /> : null}
      {tab === "class" ? <ClassReview message={message} /> : null}
      {tab === "maker" ? (
        <MissionMaker
          works={works}
          message={message}
          open={(id) => go(`mission/${id}`)}
        />
      ) : null}
      {tab === "english" ? <TranslationFix message={message} /> : null}
      {tab === "examples" ? (
        <div className="project-grid">
          {["quiz-3", "story-3", "timer-3"].map((id) => {
            const m = missions.find((m) => m.id === id)!;
            const shown = localizeMission(m, lang);
            return (
              <div className={`project-card ${m.kind}`} key={id}>
                <Icon name={m.kind} size={32} />
                <h2>{shown.title}</h2>
                <p>{shown.task}</p>
                <button onClick={() => create(m)}>{t("시범 작품 열기")}</button>
              </div>
            );
          })}
        </div>
      ) : null}
    </>
  );
}
