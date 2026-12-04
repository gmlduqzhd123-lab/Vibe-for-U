import { useState } from "react";
import { Guide } from "./Guide";
import { useT } from "./i18n";
// 첫 화면에서 바로 눌러 보는 고장 난 퀴즈. 같은 정답을 또 누르면 점수가 또 오른다(일부러 넣은 버그).
// 읽고 고르기 전에 먼저 놀아 보고, 이상한 점을 스스로 찾게 한다. 기록은 남기지 않는다.
const choices = ["햇빛과 물", "리모컨", "장난감"];
export function HomeTry({ onFix }: { onFix: () => void }) {
  const t = useT();
  const [score, setScore] = useState(0);
  const [wrong, setWrong] = useState(false);
  const press = (i: number) => {
    if (i === 0) {
      setScore(score + 1);
      setWrong(false);
    } else setWrong(true);
  };
  return (
    <section className="home-try" aria-labelledby="home-try-title">
      <div className="home-try-quiz">
        <div className="home-try-top">
          <b id="home-try-title">{t("식물이 자라는 데 필요한 것은?")}</b>
          <span data-testid="home-try-score">{t("{n}점", { n: score })}</span>
        </div>
        <div className="home-try-choices">
          {choices.map((c, i) => (
            <button type="button" key={c} onClick={() => press(i)}>
              {t(c)}
            </button>
          ))}
        </div>
      </div>
      <Guide cheer={score >= 2}>
        <span role="status">
          {score >= 2
            ? t(
                "어? 문제는 하나인데 {n}점이 됐어요! 이런 걸 ‘버그’라고 해요. 직접 고쳐 볼래요?",
                { n: score },
              )
            : score === 1
              ? t("정답! 1점이에요. 그런데… 같은 답을 한 번 더 눌러 볼래요?")
              : wrong
                ? t("아쉬워요. 다른 답도 눌러 봐요.")
                : t("이 퀴즈, 뭔가 이상해요. 먼저 정답을 눌러 볼래요?")}
        </span>
        {score >= 2 ? (
          <button type="button" className="primary" onClick={onFix}>
            {t("버그 고치러 가기")} →
          </button>
        ) : null}
      </Guide>
    </section>
  );
}
