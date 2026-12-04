import type { ReactNode } from "react";
// 길잡이 캐릭터(공작소 상자)가 말풍선으로 한 번에 한 가지만 말한다. 그림은 꾸밈이라 낭독기는 글만 읽는다.
export function Guide({
  children,
  cheer = false,
}: {
  children: ReactNode;
  cheer?: boolean;
}) {
  return (
    <div className={`guide no-print${cheer ? " cheer" : ""}`}>
      <img
        src={`${import.meta.env.BASE_URL}favicon.svg`}
        width="48"
        height="48"
        alt=""
      />
      <div className="guide-bubble">{children}</div>
    </div>
  );
}
