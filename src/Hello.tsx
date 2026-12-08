import { useEffect, useState } from "react";
import { AdventureShell, Cards } from "./AdventureShell";
import { APP_PREFIX } from "./model";
import type { Kind } from "./model";
import { Icon } from "./ui";
import { markHelloSticker } from "./adventureData";
import { useT } from "./i18n";
// 첫 모험: 처음 온 아이가 메뉴 없이, 글을 쓰지 않고, 한 화면에 한 가지씩 눌러 가며 버그를 찾고 고친다.
// 일곱 화면이며 기록은 남기지 않는다. 끝냈다는 것만 이 기기에 기억해 다음에는 바로 공작소가 열린다.
const KEY = `${APP_PREFIX}hello`;
export const helloDone = () => {
  try {
    return localStorage.getItem(KEY) === '"done"';
  } catch {
    return true;
  }
};
export const markHello = () => {
  try {
    localStorage.setItem(KEY, '"done"');
  } catch {
    // 기억하지 못하면 다음에도 첫 모험이 열릴 뿐이다.
  }
};
const answers = ["햇빛과 물", "리모컨", "장난감"];
export const helloOdd = [
  "같은 답인데 점수가 또 올랐어요.",
  "문제가 너무 어려워요.",
  "잘 모르겠어요.",
];
export const helloRules = ["누를 때마다 1점", "한 문제에 한 번만 1점"];
// 첫 모험 다음에 고를 수 있는 모험(처음 미션)
export const helloNext: [Kind, string, string][] = [
  ["story", "story-1", "이야기 만들기"],
  ["timer", "timer-1", "타이머 만들기"],
  ["pattern", "pattern-1", "그림 그리기"],
];
export function Hello({
  start,
  exit,
  lang,
  setLang,
}: {
  // 첫 화면에서 언어를 바꿀 수 있다(모험 화면에는 메뉴가 없다).
  lang: "ko" | "en";
  setLang: (lang: "ko" | "en") => void;
  // 다음 모험을 고르면 그 미션을 시작한다. 없으면(지도 보기) 미션 지도로 간다.
  start: (missionId?: string) => void;
  exit: () => void;
}) {
  const t = useT();
  const [at, setAt] = useState(0);
  const [score, setScore] = useState(0);
  const [presses, setPresses] = useState(0);
  const [note, setNote] = useState("");
  const [nudge, setNudge] = useState(false);
  // 한동안 누르지 않으면 눌러야 할 곳을 살짝 흔들어 알려 준다.
  useEffect(() => {
    setNudge(false);
    const id = setTimeout(() => setNudge(true), 5000);
    return () => clearTimeout(id);
  }, [at, presses, note]);
  const go = (n: number) => {
    setNote("");
    setAt(n);
  };
  const fixed = at >= 5;
  const press = (i: number) => {
    if (i !== 0) return setNote(t("아쉬워요. 다른 것도 눌러 봐요."));
    setNote("");
    if (at === 1) {
      setScore(1);
      go(2);
    } else if (at === 2) {
      setScore(2);
      go(3);
    } else if (fixed) {
      // 고친 규칙: 이미 맞힌 문제는 또 눌러도 점수가 그대로다.
      setScore(1);
      setPresses(presses + 1);
      if (presses + 1 >= 2) {
        markHello();
        // 끝까지 한 첫 모험은 스티커 판에 붙는다.
        markHelloSticker();
        go(6);
      }
    }
  };
  const quiz = (
    <div className="adventure-quiz">
      <div className="home-try-top">
        <b>{t("식물이 자라는 데 필요한 것은?")}</b>
        <span data-testid="hello-score">{t("{n}점", { n: score })}</span>
      </div>
      <div className="home-try-choices">
        {answers.map((a, i) => (
          <button
            type="button"
            key={a}
            className={nudge && i === 0 ? "wiggle" : ""}
            onClick={() => press(i)}
          >
            {t(a)}
          </button>
        ))}
      </div>
    </div>
  );
  const says = [
    t("안녕! 나는 뚝딱이예요. 내 퀴즈를 봐 줄래요?"),
    t("정답을 눌러 봐요."),
    t("맞았어요, 1점! 같은 답을 또 눌러 볼래요?"),
    t("어? 문제는 하나인데 2점이에요! 뭐가 이상할까요?"),
    t("규칙이 잘못됐나 봐요. 어느 쪽으로 고칠까요?"),
    t("고쳤어요! 정답을 두 번 눌러 봐요."),
    t("1점에서 멈췄어요! 버그를 고쳤네요. 다음엔 뭘 만들까요?"),
  ];
  return (
    <AdventureShell
      at={at}
      total={7}
      say={note || says[at]}
      mood={at === 3 ? "curious" : at === 6 ? "happy" : "calm"}
      cheer={at === 6}
      exit={{
        label: t(at === 6 ? "지도 보기" : "건너뛰기"),
        onClick: () => {
          markHello();
          if (at === 6) start();
          else exit();
        },
      }}
      next={
        at === 0 ? { label: t("좋아요!"), onClick: () => go(1) } : undefined
      }
    >
      {at === 0 ? (
        <p className="adventure-lang">
          <button
            type="button"
            className="text-button"
            lang={lang === "ko" ? "en" : "ko"}
            onClick={() => setLang(lang === "ko" ? "en" : "ko")}
          >
            {lang === "ko" ? "English" : "한국어"}
          </button>
        </p>
      ) : null}
      {at === 1 || at === 2 || at === 5 ? quiz : null}
      {at === 3 ? (
        <Cards
          label={t("이상한 점 고르기")}
          items={helloOdd.map((x) => t(x))}
          nudge={nudge ? 0 : -1}
          onPick={(_, i) => {
            go(4);
            if (i !== 0)
              setNote(
                t(
                  "같이 찾아봐요. 같은 답인데 점수가 또 올랐어요. 어느 쪽으로 고칠까요?",
                ),
              );
          }}
        />
      ) : null}
      {at === 4 ? (
        <Cards
          label={t("규칙 고르기")}
          items={helloRules.map((x) => t(x))}
          nudge={nudge ? 1 : -1}
          onPick={(_, i) => {
            if (i === 0)
              return setNote(t("그건 지금 규칙이에요. 다른 쪽을 골라 볼래요?"));
            setScore(0);
            setPresses(0);
            go(5);
          }}
        />
      ) : null}
      {at === 6 ? (
        <>
          <p className="adventure-sticker">
            <span className="sticker">
              <Icon name="quiz" size={20} /> {t("첫 모험 스티커")}
            </span>
          </p>
          <div
            className="adventure-cards"
            role="group"
            aria-label={t("다음 모험")}
          >
            {helloNext.map(([kind, id, label]) => (
              <button type="button" key={id} onClick={() => start(id)}>
                <Icon name={kind} size={28} />
                {t(label)}
              </button>
            ))}
          </div>
        </>
      ) : null}
    </AdventureShell>
  );
}
