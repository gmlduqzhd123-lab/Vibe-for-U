import type { ReactNode } from "react";
// 길잡이 캐릭터(공작소 상자)가 말풍선으로 한 번에 한 가지만 말한다. 그림은 꾸밈이라 낭독기는 글만 읽는다.
// 표정: calm(평소), curious(궁금해요 · 눈을 크게 뜨고 입을 동그랗게), happy(기뻐요 · 웃는 눈과 큰 웃음).
export type Mood = "calm" | "curious" | "happy";
function Face({ mood }: { mood: Mood }) {
  return (
    <svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true">
      <rect width="64" height="64" rx="20" fill="#7762bf" />
      <path d="M19 17h26v30H19z" fill="#f8ca59" />
      <path d="M15 20h34M25 16v31M37 16v31" stroke="#fff5cf" strokeWidth="3" />
      {mood === "happy" ? (
        <>
          <path
            d="M23 31q3-4 6 0M35 31q3-4 6 0"
            fill="none"
            stroke="#352955"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M25 36q7 9 14 0z" fill="#352955" />
        </>
      ) : mood === "curious" ? (
        <>
          <circle cx="26" cy="29" r="3" fill="#352955" />
          <circle cx="38" cy="29" r="3" fill="#352955" />
          <circle
            cx="32"
            cy="39"
            r="3"
            fill="none"
            stroke="#352955"
            strokeWidth="2.5"
          />
        </>
      ) : (
        <>
          <circle cx="26" cy="30" r="2" fill="#352955" />
          <circle cx="38" cy="30" r="2" fill="#352955" />
          <path
            d="M27 38q5 5 10 0"
            fill="none"
            stroke="#352955"
            strokeWidth="2.5"
          />
        </>
      )}
    </svg>
  );
}
export function Guide({
  children,
  cheer = false,
  mood,
}: {
  children: ReactNode;
  // 기쁜 소식(버그를 고쳤어요 등): 웃는 표정으로 살짝 뛴다.
  cheer?: boolean;
  mood?: Mood;
}) {
  const face = mood ?? (cheer ? "happy" : "calm");
  return (
    <div className={`guide no-print${cheer ? " cheer" : ""}`} data-mood={face}>
      <Face mood={face} />
      <div className="guide-bubble">{children}</div>
    </div>
  );
}
