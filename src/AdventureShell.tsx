import "./late.css";
import type { ReactNode } from "react";
import { Guide } from "./Guide";
import { SpeakButton } from "./Speak";
import type { Mood } from "./Guide";
import { useT } from "./i18n";
// 모험 화면의 틀: 한 화면에 한 가지만 한다. 위에는 얼마나 왔는지, 가운데는 길잡이의 한마디와 할 일,
// 아래에는 언제나 같은 자리의 큰 버튼 하나가 있다. 메뉴와 설정은 보여 주지 않는다.
export function AdventureShell({
  at,
  total,
  say,
  mood = "calm",
  cheer = false,
  children,
  next,
  back,
  exit,
}: {
  at: number;
  total: number;
  // 길잡이의 한마디. 글을 읽기 어려운 아이는 말풍선 옆 단추로 들을 수 있다.
  say: string;
  mood?: Mood;
  cheer?: boolean;
  children?: ReactNode;
  // 다음으로 가는 큰 버튼. 화면에서 고르면 저절로 넘어가는 곳에서는 없다.
  next?: { label: string; onClick: () => void; disabled?: boolean };
  back?: () => void;
  exit: { label: string; onClick: () => void };
}) {
  const t = useT();
  return (
    <section className="adventure" aria-label={t("모험")}>
      <header className="adventure-top">
        <ol
          className="adventure-dots"
          aria-label={t("{n} / {m} 화면", { n: at + 1, m: total })}
        >
          {Array.from({ length: total }, (_, i) => (
            <li
              key={i}
              className={i < at ? "done" : i === at ? "now" : ""}
              aria-hidden="true"
            />
          ))}
        </ol>
        <button type="button" className="text-button" onClick={exit.onClick}>
          {exit.label}
        </button>
      </header>
      <div className="adventure-body">
        <Guide mood={mood} cheer={cheer}>
          <span role="status">{say}</span>
          <SpeakButton key={say} text={say} compact />
        </Guide>
        {children}
      </div>
      <footer className="adventure-foot">
        {back ? (
          <button type="button" className="text-button" onClick={back}>
            ← {t("앞으로")}
          </button>
        ) : (
          <span />
        )}
        {next ? (
          <button
            type="button"
            className="primary adventure-next"
            disabled={next.disabled}
            onClick={next.onClick}
          >
            {next.label} →
          </button>
        ) : null}
      </footer>
    </section>
  );
}
// 고르는 카드 묶음: 큰 카드 가운데 하나를 누른다.
export function Cards({
  label,
  items,
  picked,
  onPick,
  nudge = -1,
}: {
  label: string;
  items: string[];
  picked?: string;
  onPick: (item: string, index: number) => void;
  // 한동안 누르지 않으면 살짝 흔들어 줄 카드의 번호
  nudge?: number;
}) {
  return (
    <div className="adventure-cards" role="group" aria-label={label}>
      {items.map((item, i) => (
        <button
          type="button"
          key={item}
          className={i === nudge ? "wiggle" : ""}
          aria-pressed={picked === item}
          onClick={() => onPick(item, i)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
