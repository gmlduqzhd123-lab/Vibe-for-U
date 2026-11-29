import "./late.css";
import { useState } from "react";
import { useT } from "./i18n";
// 낯선 말 풀이. 낱말 목록(LearningWords)과, 그 낱말이 나오는 단계에서 바로 눌러 보는 뜻 보기(WordHelp)가 함께 쓴다.
export const learningWords: [string, string][] = [
  ["요청문", "만들고 싶은 것과 지켜야 할 약속을 설명하는 말이에요."],
  ["검사", "내 생각대로 움직이는지 직접 확인하는 일이에요."],
  ["버그", "기대한 것과 다르게 움직이는 부분이에요."],
  ["상태", "점수나 남은 시간처럼 앱이 지금 기억하는 값이에요."],
  ["버전", "고치기 전후의 모습을 이름 붙여 남긴 것이에요."],
  [
    "포트폴리오",
    "예상·검사·수정 이유를 모아 내가 배운 것을 소개하는 기록이에요.",
  ],
];
// 다섯 단계마다 처음 만나는 낱말
export const stageWords = [
  [],
  ["요청문"],
  ["상태"],
  ["검사", "버그"],
  ["버전", "포트폴리오"],
];
// 낱말을 누르면 그 자리에서 뜻이 나온다. 다시 누르면 닫힌다.
export function WordHelp({ words }: { words: string[] }) {
  const t = useT();
  const [open, setOpen] = useState("");
  const list = learningWords.filter(([w]) => words.includes(w));
  if (!list.length) return null;
  const meaning = list.find(([w]) => w === open)?.[1];
  return (
    <div className="word-help no-print">
      <span>{t("이 말이 뭐예요?")}</span>
      {list.map(([word]) => (
        <button
          type="button"
          key={word}
          className="word-chip"
          aria-expanded={open === word}
          onClick={() => setOpen(open === word ? "" : word)}
        >
          {t(word)}
        </button>
      ))}
      <p role="status">
        {meaning ? (
          <>
            <b>{t(open)}</b>: {t(meaning)}
          </>
        ) : null}
      </p>
    </div>
  );
}
