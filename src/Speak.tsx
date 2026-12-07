import { useEffect, useState } from "react";
import { Icon } from "./ui";
import { useLang, useT } from "./i18n";
// 브라우저의 음성 합성으로 안내 글을 소리 내어 읽는다. 지원하지 않으면 버튼을 숨긴다.
const supported = () =>
  typeof window !== "undefined" &&
  "speechSynthesis" in window &&
  typeof SpeechSynthesisUtterance !== "undefined";
export function SpeakButton({
  text,
  label = "읽어 주기",
  compact = false,
}: {
  text: string;
  label?: string;
  // 그림만 보이는 작은 단추(이름은 화면 읽기 프로그램에만 알린다)
  compact?: boolean;
}) {
  const [speaking, setSpeaking] = useState(false);
  const t = useT();
  // 화면 언어에 맞는 음성으로 읽는다(영어 화면에서 한국어 음성이 영어를 읽지 않게).
  const voice = useLang() === "en" ? "en-US" : "ko-KR";
  useEffect(
    () => () => {
      if (speaking && supported()) speechSynthesis.cancel();
    },
    [speaking],
  );
  if (!supported()) return null;
  return (
    <button
      type="button"
      className={compact ? "speak-button speak-compact" : "speak-button"}
      aria-pressed={speaking}
      aria-label={
        compact ? (speaking ? t("읽기 멈추기") : t(label)) : undefined
      }
      onClick={() => {
        speechSynthesis.cancel();
        if (speaking) return setSpeaking(false);
        const u = new SpeechSynthesisUtterance(text);
        u.lang = voice;
        u.rate = 0.9;
        u.onend = u.onerror = () => setSpeaking(false);
        setSpeaking(true);
        speechSynthesis.speak(u);
      }}
    >
      <Icon name="sound" size={17} />
      {compact ? null : speaking ? t("읽기 멈추기") : t(label)}
    </button>
  );
}
