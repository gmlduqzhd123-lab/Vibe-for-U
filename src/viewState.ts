import { useCallback, useState } from "react";
import { APP_PREFIX } from "./model";
// 화면을 떠났다 돌아와도(뒤로 가기·새로 고침) 찾던 낱말과 고른 조건을 그대로 둔다.
// 탭 저장소(sessionStorage)에 두어 탭을 닫으면 사라지고, 다음 사용자를 시작하면 지운다.
const KEY = `${APP_PREFIX}view:`;
type Values = Record<string, string | number>;
function read<T extends Values>(name: string, initial: T): T {
  try {
    const raw: unknown = JSON.parse(sessionStorage.getItem(KEY + name) ?? "{}");
    if (!raw || typeof raw !== "object") return initial;
    const out: Values = { ...initial };
    // 모르는 값이나 다른 종류의 값은 버리고 기본값을 쓴다.
    for (const k of Object.keys(initial)) {
      const v = (raw as Record<string, unknown>)[k];
      if (typeof v === typeof initial[k]) out[k] = v as string | number;
    }
    return out as T;
  } catch {
    return initial;
  }
}
export function useViewState<T extends Values>(name: string, initial: T) {
  const [value, setValue] = useState(() => read(name, initial));
  const set = useCallback(
    (patch: Partial<T>) =>
      setValue((old) => {
        const next = { ...old, ...patch };
        try {
          sessionStorage.setItem(KEY + name, JSON.stringify(next));
        } catch {
          // 기억하지 못하면 돌아왔을 때 처음 상태로 보일 뿐이다.
        }
        return next;
      }),
    [name],
  );
  return [value, set] as const;
}
export function forgetViewState() {
  try {
    for (let i = sessionStorage.length - 1; i >= 0; i--) {
      const k = sessionStorage.key(i);
      if (k?.startsWith(KEY)) sessionStorage.removeItem(k);
    }
  } catch {
    // 탭 저장소를 쓸 수 없으면 지울 것도 없다.
  }
}
