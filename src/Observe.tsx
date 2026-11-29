import "./late.css";
import { useState } from "react";
import { APP_PREFIX } from "./model";
import { downloadText } from "./storage";
import { useT } from "./i18n";
// 학생 써 보기 관찰표: 학생 두세 명이 혼자 5분쯤 써 보는 동안 어디서 멈추는지 적는다.
// 이름 대신 번호를 쓰며, 적은 내용은 이 기기에만 둔다. 화면을 고칠 때 어디부터 고칠지 정하는 근거로 쓴다.
const KEY = `${APP_PREFIX}observe`;
export const observePoints = [
  "첫 화면에서 시작하는 곳을 찾는다",
  "미션을 고르고 시작한다",
  "목표 정하기를 읽고 넘어간다",
  "내 말로 요청을 적는다",
  "예상을 적고 앱을 눌러 본다",
  "설정을 바꿔 앱을 고친다",
  "자동 검사를 하고 직접 확인을 적는다",
  "어떻게 움직이는지 설명을 적는다",
];
export const observeMarks = ["", "혼자 함", "도움 받음", "멈춤"];
const STUDENTS = 3;
type Sheet = { marks: number[][]; notes: string[] };
const empty = (): Sheet => ({
  marks: observePoints.map(() => Array(STUDENTS).fill(0)),
  notes: observePoints.map(() => ""),
});
// 저장된 표가 지금 표와 모양이 다르면(관찰할 곳이 바뀌었으면) 빈 표로 시작한다.
function read(): Sheet {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "null") as Sheet | null;
    const ok =
      s &&
      Array.isArray(s.marks) &&
      Array.isArray(s.notes) &&
      s.marks.length === observePoints.length &&
      s.notes.length === observePoints.length &&
      s.marks.every(
        (r) =>
          Array.isArray(r) &&
          r.length === STUDENTS &&
          r.every((v) => Number.isInteger(v) && v >= 0 && v < 4),
      ) &&
      s.notes.every((n) => typeof n === "string");
    return ok ? s : empty();
  } catch {
    return empty();
  }
}
// 가장 많이 멈춘 곳부터: 멈춤 2점, 도움 받음 1점으로 센다.
export function observeRanking(marks: number[][]) {
  return marks
    .map((row, i) => ({
      point: observePoints[i],
      score: row.reduce((n, v) => n + (v === 3 ? 2 : v === 2 ? 1 : 0), 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
}
export function Observe({ message }: { message: (s: string) => void }) {
  const t = useT();
  const [sheet, setSheet] = useState(read);
  const save = (next: Sheet) => {
    setSheet(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // 저장하지 못해도 이번 화면에서는 그대로 쓴다.
    }
  };
  const ranking = observeRanking(sheet.marks);
  const cell = (s: string) => `"${s.replace(/"/g, '""')}"`;
  return (
    <details className="panel observe">
      <summary>{t("학생 써 보기 관찰표")}</summary>
      <p>
        {t(
          "학생 두세 명이 혼자 5분쯤 써 보게 하고, 옆에서 말없이 지켜보며 적어요. 이름 대신 번호를 쓰고, 적은 내용은 이 기기에만 남아요.",
        )}
      </p>
      <div className="table-scroll">
        <table className="observe-table">
          <thead>
            <tr>
              <th>{t("살펴볼 곳")}</th>
              {Array.from({ length: STUDENTS }, (_, k) => (
                <th key={k}>{t("학생 {n}", { n: k + 1 })}</th>
              ))}
              <th>{t("본 것 적기")}</th>
            </tr>
          </thead>
          <tbody>
            {observePoints.map((point, i) => (
              <tr key={point}>
                <th scope="row">{t(point)}</th>
                {sheet.marks[i].map((mark, k) => (
                  <td key={k}>
                    <select
                      aria-label={t("{point} · 학생 {n}", {
                        point: t(point),
                        n: k + 1,
                      })}
                      value={mark}
                      onChange={(e) =>
                        save({
                          ...sheet,
                          marks: sheet.marks.map((r, a) =>
                            a === i
                              ? r.map((v, b) =>
                                  b === k ? Number(e.target.value) : v,
                                )
                              : r,
                          ),
                        })
                      }
                    >
                      {observeMarks.map((m, v) => (
                        <option key={v} value={v}>
                          {m ? t(m) : "–"}
                        </option>
                      ))}
                    </select>
                  </td>
                ))}
                <td>
                  <input
                    aria-label={t("{point} · 본 것 적기", { point: t(point) })}
                    maxLength={200}
                    value={sheet.notes[i]}
                    onChange={(e) =>
                      save({
                        ...sheet,
                        notes: sheet.notes.map((n, a) =>
                          a === i ? e.target.value : n,
                        ),
                      })
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p role="status">
        {ranking.length
          ? t("가장 많이 막힌 곳: {list}", {
              list: ranking
                .slice(0, 3)
                .map((x) => t(x.point))
                .join(" / "),
            })
          : t("아직 막힌 곳을 적지 않았어요.")}
      </p>
      <div className="button-row">
        <button
          onClick={() => {
            downloadText(
              "학생-써보기-관찰표.csv",
              String.fromCharCode(0xfeff) +
                [
                  [
                    t("살펴볼 곳"),
                    ...Array.from({ length: STUDENTS }, (_, k) =>
                      t("학생 {n}", { n: k + 1 }),
                    ),
                    t("본 것 적기"),
                  ],
                  ...observePoints.map((p, i) => [
                    t(p),
                    ...sheet.marks[i].map((v) => t(observeMarks[v])),
                    sheet.notes[i],
                  ]),
                ]
                  .map((r) => r.map(cell).join(","))
                  .join("\r\n"),
              "text/csv",
            );
            message(t("관찰표를 내려받았어요."));
          }}
        >
          {t("표 내려받기 (CSV)")}
        </button>
        <button className="text-button" onClick={() => save(empty())}>
          {t("표 비우기")}
        </button>
      </div>
    </details>
  );
}
