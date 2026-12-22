import { SendGuardContext } from "./sendGuard";
import {
  COURSE_FORMAT,
  MISSION_FORMAT,
  adoptMissions,
  forgetCustomMissions,
  isNewerMission,
  loadCustomMissions,
  parseCourseFile,
  parseMissionFile,
  replaceCustomMission,
  saveCourse,
  saveCustomMission,
} from "./customMissions";
import type { MissionUpdate } from "./customMissions";
import { AppError, errorText } from "./appError";
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { Kind, Mode, Work, Mission, Snapshot, Version } from "./model";
import type { SharePayload } from "./qrTransfer";
import {
  APP_PREFIX,
  LIMITS,
  makeWork,
  modes,
  stageNames,
  uid,
  now,
  clone,
} from "./model";
import { loadMissions, missions } from "./missionStore";
import {
  clearClassSession,
  clearWorks,
  deleteWork,
  downloadWorks,
  importWorks,
  readAllWorks,
  downloadText,
  parseImportWithUndo,
  saveWork,
  jsonBytes,
} from "./storage";
import { RoleHome as Home } from "./RoleHome";
// 미션 목록·미션 안내·작품 선반은 첫 화면(홈)에 필요 없어 나눠 불러온다(첫 화면 묶음을 가볍게).
const Missions = lazy(() =>
  import("./Pages").then((m) => ({ default: m.Missions })),
);
const MissionDetail = lazy(() =>
  import("./Pages").then((m) => ({ default: m.MissionDetail })),
);
const Library = lazy(() =>
  import("./Pages").then((m) => ({ default: m.Library })),
);
import { Icon, Mascot, Empty, Field } from "./ui";

import { announceChange, useChanges, useWorkLock } from "./tabLock";
import { ErrorBoundary } from "./ErrorBoundary";
import { forgetViewState } from "./viewState";
import {
  forgetHistory,
  loadHistory,
  move,
  remember,
  saveHistory,
  stepOf,
} from "./undoHistory";
import type { History } from "./undoHistory";

// 친구 검사 파일 검사는 파일을 열 때만 불러온다(첫 화면 묶음을 가볍게).
const Hello = lazy(() => import("./Hello").then((m) => ({ default: m.Hello })));
const Adventure = lazy(() =>
  import("./Adventure").then((m) => ({ default: m.Adventure })),
);
const peerTools = () => import("./peer");
// 개인정보 확인 규칙은 보낼 때만 쓰므로 첫 화면 뒤에 미리 받아 둔다(첫 화면 묶음을 가볍게).
// 받아 둔 뒤에는 누른 그 자리에서 바로 확인하므로, 공유 창처럼 누른 직후에만 열리는 기능도 그대로 쓴다.
let privacy: typeof import("./privacy") | null = null;
const privacyTools = () =>
  import("./privacy").then((m) => {
    privacy = m;
    return m;
  });
if (typeof window !== "undefined")
  (window.requestIdleCallback ?? ((f: () => void) => setTimeout(f, 1500)))(
    () => void privacyTools().catch(() => {}),
  );
import type { PeerRequest, PeerResponse } from "./peer";
import "./Welcome.css";
import { LangContext, TRANSLATION_EVENT, langs, translate } from "./i18n";
import {
  englishReady,
  loadEnglishMissions,
  localizeMission,
} from "./missionText";
import type { Lang } from "./i18n";
import { flowOrder } from "./model";
import type { Flow } from "./model";
const SharePage = lazy(() => import("./SharePage"));
const Receive = lazy(() =>
  import("./QrShare").then((m) => ({ default: m.Receive })),
);
const CompareWorks = lazy(() =>
  import("./CompareWorks").then((m) => ({ default: m.CompareWorks })),
);
const Growth = lazy(() =>
  import("./Growth").then((m) => ({ default: m.Growth })),
);
const MissionMap = lazy(() =>
  import("./MissionMap").then((m) => ({ default: m.MissionMap })),
);
const LessonKit = lazy(() =>
  import("./LessonKit").then((m) => ({ default: m.LessonKit })),
);
const BugHunt = lazy(() =>
  import("./BugHunt").then((m) => ({ default: m.BugHunt })),
);
const WrapUp = lazy(() =>
  import("./WrapUp").then((m) => ({ default: m.WrapUp })),
);
// 첫 화면에 필요 없는 화면은 열 때 불러온다(오프라인 캐시에는 미리 들어간다).
const Workspace = lazy(() =>
  import("./Workspace").then((m) => ({ default: m.Workspace })),
);
const Portfolio = lazy(() =>
  import("./Portfolio").then((m) => ({ default: m.Portfolio })),
);
const Teacher = lazy(() =>
  import("./Teacher").then((m) => ({ default: m.Teacher })),
);
const PeerCheck = lazy(() =>
  import("./PeerCheck").then((m) => ({ default: m.PeerCheck })),
);
const PeerApply = lazy(() =>
  import("./PeerCheck").then((m) => ({ default: m.PeerApply })),
);
const Present = lazy(() =>
  import("./Present").then((m) => ({ default: m.Present })),
);
const Explore = lazy(() =>
  import("./Welcome").then((m) => ({ default: m.Explore })),
);
const Prepare = lazy(() =>
  import("./Welcome").then((m) => ({ default: m.Prepare })),
);
const QuickTry = lazy(() =>
  import("./Welcome").then((m) => ({ default: m.QuickTry })),
);
const LessonLanding = lazy(() =>
  import("./Welcome").then((m) => ({ default: m.LessonLanding })),
);
function getSetting<T>(key: string, fallback: T): T {
  try {
    const s = localStorage.getItem(APP_PREFIX + key);
    return s ? (JSON.parse(s) as T) : fallback;
  } catch {
    return fallback;
  }
}
type Dialog = {
  title: string;
  body: string;
  action: () => Promise<void> | void;
  backup: Work[];
  label?: string;
};
// 미션 글은 첫 화면 뒤에 받아 오고, 받은 뒤 선생님이 만든 미션을 기본 미션 뒤에 붙인다.
// 작품을 읽기 전에 이 일이 끝나기를 기다린다(작품의 미션 번호를 확인해야 하므로).
const missionsReady = loadMissions().then(() => loadCustomMissions());
const readRoute = () => location.hash.replace(/^#\/?/, "") || "home";
export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [runtimeEpoch, setRuntimeEpoch] = useState(0);
  const [mode, setModeState] = useState<Mode>(() => {
    const saved = getSetting<string>("mode", "child");
    return modes.includes(saved as Mode) ? (saved as Mode) : "child";
  });
  // 영어 번역을 고치면(교사 자료실) 번역표가 바뀌므로 화면 전체를 다시 그린다.
  const [, redraw] = useState(0);
  useEffect(() => {
    const bump = () => redraw((n) => n + 1);
    addEventListener(TRANSLATION_EVENT, bump);
    return () => removeEventListener(TRANSLATION_EVENT, bump);
  }, []);
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = getSetting<string>("lang", "ko");
    return langs.some((l) => l.id === saved) ? (saved as Lang) : "ko";
  });
  const t = (s: string, vars?: Record<string, string | number>) =>
    translate(lang, s, vars);
  // 영어를 고르면 영어 미션 글을 불러오고, 다 오면 다시 그린다.
  const [, setEnglishLoaded] = useState(englishReady());
  useEffect(() => {
    if (lang === "en" && !englishReady())
      loadEnglishMissions()
        .then(() => setEnglishLoaded(true))
        .catch(() => {});
  }, [lang]);
  const [works, setWorks] = useState<Work[]>([]);
  const worksRef = useRef<Work[]>([]);
  const [hidden, setHidden] = useState<string[]>(() => {
    const v = getSetting<unknown>("hidden", []);
    return Array.isArray(v)
      ? v.filter((id): id is string => typeof id === "string")
      : [];
  });
  // 다른 탭에서 다음 사용자를 시작하면 이 탭도 접어 둔 목록을 따라간다.
  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.key !== `${APP_PREFIX}hidden`) return;
      const v = getSetting<unknown>("hidden", []);
      setHidden(
        Array.isArray(v)
          ? v.filter((id): id is string => typeof id === "string")
          : [],
      );
    };
    addEventListener("storage", sync);
    return () => removeEventListener("storage", sync);
  }, []);
  const [lastId, setLastId] = useState<string>(() => getSetting("last", ""));
  // 화면 보기: 고대비, 읽기 쉬운 글꼴·넓은 줄 간격. 기기에 기억하고 문서 전체에 표시한다.
  const [display, setDisplayState] = useState(() => {
    const v = getSetting<Partial<Record<"contrast" | "readable", unknown>>>(
      "view",
      {},
    );
    return { contrast: v.contrast === true, readable: v.readable === true };
  });
  // 진행 순서: "play"는 먼저 눌러 보고 고친 뒤 적는 순서(어린이·쉬운 모드의 기본),
  // "plan"은 활동지와 같은 1→5단계 순서. 일반 입문자 모드는 언제나 활동지 순서다.
  const [flowChoice, setFlowChoice] = useState<Flow>(() =>
    getSetting<string>("flow", "play") === "plan" ? "plan" : "play",
  );
  const flow: Flow = mode === "adult" ? "plan" : flowChoice;
  const setDisplay = (v: typeof display) => {
    setDisplayState(v);
    setting("view", v);
  };
  useEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute("data-contrast", display.contrast);
    root.toggleAttribute("data-readable", display.readable);
  }, [display]);
  const [loading, setLoading] = useState(true);
  const [storageStatus, setStorageStatus] = useState("불러오는 중");
  const [storageError, setStorageError] = useState("");
  const [unreadable, setUnreadable] = useState<unknown[]>([]);
  const [peerRequest, setPeerRequest] = useState<PeerRequest | null>(null);
  const [peerResponse, setPeerResponse] = useState<PeerResponse | null>(null);
  // 작품별 되돌리기 기록(같은 탭에서는 새로고침해도 남는다)
  const histories = useRef(new Map<string, History>());
  const historyOf = (id: string) => {
    let h = histories.current.get(id);
    if (!h) histories.current.set(id, (h = loadHistory(id)));
    return h;
  };
  // 바꾸기 전 모습을 되돌리기에 남긴다. coalesce는 연속 입력을 한 단계로 묶는다.
  const track = (w: Work, coalesce = false) => {
    const h = historyOf(w.id);
    if (remember(h, stepOf(w), coalesce)) saveHistory(w.id, h);
  };
  const [toast, setToast] = useState("");
  const [copyFallback, setCopyFallback] = useState<string | null>(null);
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [dialogBusy, setDialogBusy] = useState(false);
  const [updateReady, setUpdateReady] = useState(false);
  const [announce, setAnnounce] = useState("");
  const firstRoute = useRef(true);
  const importInput = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const pending = useRef(new Map<string, Work>());
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());
  const queue = useRef(Promise.resolve());
  const message = useCallback((s: string) => setToast(s), []);
  const setting = useCallback(
    (key: string, value: unknown) => {
      try {
        localStorage.setItem(APP_PREFIX + key, JSON.stringify(value));
        return true;
      } catch {
        message(
          "기기 설정을 저장하지 못했어요. 현재 화면에서는 계속 사용할 수 있어요. 파일 백업을 권장해요.",
        );
        return false;
      }
    },
    [message],
  );
  const setAll = useCallback((all: Work[]) => {
    worksRef.current = all;
    setWorks(all);
  }, []);
  const flushOne = useCallback((id: string) => {
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    timers.current.delete(id);
    const work = pending.current.get(id);
    if (!work) return;
    queue.current = queue.current.then(async () => {
      try {
        await saveWork(work);
        announceChange();
        if (pending.current.get(id) === work) pending.current.delete(id);
        if (!pending.current.size) {
          setStorageStatus("기기에 저장됨");
          setStorageError("");
        }
      } catch (error) {
        setStorageStatus("저장 실패 · 편집 내용 유지 중");
        setStorageError(
          // 첫 줄은 화면 언어로 바꿔 보여 주고, 둘째 줄의 브라우저 오류는 그대로 둔다.
          `기기에 저장하지 못했어요. 브라우저의 저장 공간과 권한을 확인하고 다시 시도하거나 파일로 내보내세요.\n${error instanceof Error ? error.message : ""}`,
        );
      }
    });
  }, []);
  const flush = useCallback(async () => {
    for (const id of pending.current.keys()) flushOne(id);
    await queue.current;
  }, [flushOne]);
  const persist = useCallback(
    (work: Work) => {
      const next = { ...work, updatedAt: now() };
      setAll([...worksRef.current.filter((w) => w.id !== next.id), next]);
      pending.current.set(next.id, next);
      setStorageStatus("저장 대기 중");
      const old = timers.current.get(next.id);
      if (old) clearTimeout(old);
      timers.current.set(
        next.id,
        setTimeout(() => flushOne(next.id), 400),
      );
    },
    [flushOne, setAll],
  );
  // 다른 탭이 저장·삭제하면 아직 저장 전인 이 탭의 편집본은 그대로 두고 목록을 새로 읽는다.
  const refresh = useCallback(() => {
    void missionsReady
      .then(readAllWorks)
      .then(({ works: all, unreadable }) => {
        setUnreadable(unreadable);
        const ids = new Set(all.map((w) => w.id));
        setAll([
          ...all.map((w) => pending.current.get(w.id) ?? w),
          ...[...pending.current.values()].filter((w) => !ids.has(w.id)),
        ]);
      })
      .catch(() => {});
  }, [setAll]);
  useChanges(refresh);
  useEffect(() => {
    let alive = true;
    missionsReady
      .then(readAllWorks)
      .then(({ works: all, unreadable }) => {
        if (alive) {
          setAll(all);
          setUnreadable(unreadable);
          setStorageStatus("기기에 저장됨");
        }
      })
      .catch(() => {
        if (alive) {
          setStorageStatus("저장소 연결 실패");
          setStorageError(
            "기기 저장소를 열 수 없어요. 편집은 계속할 수 있으며, 파일로 내보내어 보관해 주세요.",
          );
        }
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [setAll]);
  useEffect(() => {
    const listener = () => setRoute(readRoute());
    window.addEventListener("hashchange", listener);
    return () => window.removeEventListener("hashchange", listener);
  }, []);
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (pending.current.size) {
        void flush();
        e.preventDefault();
      }
    };
    const hiddenSave = () => {
      if (document.hidden) void flush();
    };
    window.addEventListener("beforeunload", warn);
    document.addEventListener("visibilitychange", hiddenSave);
    return () => {
      window.removeEventListener("beforeunload", warn);
      document.removeEventListener("visibilitychange", hiddenSave);
    };
  }, [flush]);
  useEffect(() => {
    const ready = () => setUpdateReady(true);
    addEventListener("ttukttak:update", ready);
    return () => removeEventListener("ttukttak:update", ready);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const timeout = setTimeout(() => setToast(""), 6000);
    return () => clearTimeout(timeout);
  }, [toast]);
  useEffect(() => {
    if (dialog || copyFallback !== null) {
      previousFocus.current = document.activeElement as HTMLElement;
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
      previousFocus.current?.focus();
    }
  }, [dialog, copyFallback]);
  const go = useCallback(
    (path: string) => {
      void flush();
      location.hash = "/" + path;
      window.scrollTo({ top: 0, behavior: "instant" });
    },
    [flush],
  );
  const setLang = (v: Lang) => {
    setLangState(v);
    setting("lang", v);
  };
  const setMode = (v: Mode) => {
    setModeState(v);
    setting("mode", v);
  };
  // 같은 단추를 1초 안에 잇달아 누른 것인지(다른 미션·다른 작품은 막지 않는다).
  const pressed = useRef({ key: "", at: 0 });
  const again = (key: string) => {
    const now = Date.now();
    const same = pressed.current.key === key && now - pressed.current.at < 1000;
    pressed.current = { key, at: now };
    return same;
  };
  const create = (
    m: Mission,
    normal = false,
    starter?: { prediction: string; reason: string },
  ) => {
    // 단추를 잇달아 눌러도 작품은 하나만 만든다.
    if (again(`create:${m.id}`)) return;
    const work = makeWork(m, normal);
    if (starter) {
      work.draft.prediction = starter.prediction;
      work.draft.change.reason = starter.reason;
      work.draft.change.behavior = "같은 문제는 한 번만 채점하기";
    }
    persist(work);
    setLastId(work.id);
    setting("last", work.id);
    // 먼저 눌러 보는 흐름에서는 한 화면에 한 가지씩 하는 모험 모드로 시작한다(체험에서 옮겨 온 작품은 공작소로).
    go(
      flow === "play" && !starter
        ? `play/${work.id}`
        : `work/${work.id}/${flowOrder(flow)[0]}`,
    );
  };
  // QR로 받은 작품 설정을 이 기기의 새 작품으로 더한다. 처음 시작 버전도 받은 설정으로 둔다.
  const receiveWork = (p: Extract<SharePayload, { k: "work" }>) => {
    // 함께 온 선생님 미션은 받기를 누를 때 이 기기에 남긴다.
    if (p.missions) adoptMissions(p.missions);
    const m = missions.find((x) => x.id === p.missionId);
    if (!m) return;
    const work = makeWork(localizeMission(m, lang));
    work.draft = {
      ...work.draft,
      title: p.title || work.draft.title,
      config: p.config,
    };
    work.versions = [
      { ...work.versions[0], label: "QR로 받은 작품", data: clone(work.draft) },
    ];
    work.editingLabel = "QR로 받은 복사본 · 현재 편집본";
    persist(work);
    setLastId(work.id);
    setting("last", work.id);
    go(`work/${work.id}/0`);
    message("QR로 받은 작품을 새 작품으로 더했어요.");
  };
  // 버그 탐정 도전: 정상 작품에 버그 하나를 숨겨 새 작품으로 만든다.
  const startBugHunt = async (kind?: Kind) => {
    const { makeBugChallenge, isBugChallenge } = await import("./bugChallenge");
    const n = worksRef.current.filter(isBugChallenge).length + 1;
    const work = makeBugChallenge(
      (m) =>
        t("버그 탐정 {n}번 · {title}", {
          n,
          title: localizeMission(m, lang).title,
        }),
      kind,
    );
    persist(work);
    setLastId(work.id);
    setting("last", work.id);
    go(`work/${work.id}/2`);
  };
  const parts = route.split("/");
  // 접어 둔(이전 사용자) 작품은 주소나 뒤로 가기로도 열지 않는다. 작품 선반에서 명시적으로 열어야 한다.
  const folded = hidden.includes(parts[1] ?? "");
  const active = folded ? undefined : works.find((w) => w.id === parts[1]);
  const lock = useWorkLock(
    parts[0] === "work" || parts[0] === "play" ? active?.id : undefined,
    refresh,
  );
  const readOnly = lock.state === "other";
  const blocked = () => {
    if (readOnly)
      message(
        "다른 탭에서 이 작품을 편집하고 있어요. 이 탭에서 편집하기를 누른 뒤 다시 시도해 주세요.",
      );
    return readOnly;
  };
  const found = missions.find((m) => m.id === (active?.missionId ?? parts[1]));
  const mission = found && localizeMission(found, lang);
  const activeId = active?.id;
  const view = parts[0];
  useEffect(() => {
    if (activeId && (view === "work" || view === "play")) {
      setLastId(activeId);
      setting("last", activeId);
    }
  }, [activeId, view, setting]);
  // 처음 온 아이: 이 기기에 작품이 없고 첫 모험을 한 적이 없으면, 첫 화면 대신 첫 모험을 연다.
  // 일반 입문자 모드나 활동지 순서를 고른 기기(수업용)에서는 열지 않는다.
  const firstVisit = useRef(true);
  // 접어 둔(이전 사용자) 작품은 세지 않는다.
  const shownCount = works.filter((w) => !hidden.includes(w.id)).length;
  useEffect(() => {
    if (loading || !firstVisit.current) return;
    firstVisit.current = false;
    if (view !== "home" || flow !== "play") return;
    if (!shownCount && getSetting<string>("hello", "") !== "done") go("hello");
    // 다시 온 아이: 하던 작품이 있으면 글이 많은 첫 화면 대신 모험 지도에서 시작한다.
    // (주소를 직접 열었을 때만이다. 메뉴에서 첫 화면으로 가면 첫 화면이 그대로 나온다.)
    else if (shownCount && mode === "child") go("missions");
  }, [loading, view, flow, mode, shownCount, go]);
  const edit = (fn: (d: Snapshot) => Snapshot, record = true) => {
    if (!active || readOnly) return;
    const current = worksRef.current.find((w) => w.id === active.id)!;
    if (record) track(current, true);
    persist({
      ...current,
      draft: fn(current.draft),
      editingLabel: current.editingLabel.includes("복원")
        ? current.editingLabel
        : "현재 편집본",
    });
  };
  const moveInHistory = (from: "undo" | "redo") => {
    if (!active || blocked()) return;
    const h = historyOf(active.id);
    const current = worksRef.current.find((w) => w.id === active.id)!;
    const target = move(h, from, stepOf(current));
    if (!target) return;
    saveHistory(active.id, h);
    // 버전 복원을 되돌릴 때처럼 설정이 통째로 바뀌면 실행 화면을 처음 상태로 연다.
    if (target.versions !== current.versions) setRuntimeEpoch((n) => n + 1);
    persist({ ...current, ...target });
    message(
      from === "undo" ? "한 단계 되돌렸어요." : "되돌린 것을 다시 했어요.",
    );
  };
  const undoHistory = active ? historyOf(active.id) : undefined;
  const copy = async (text: string) => {
    if (!text.trim()) {
      message("먼저 복사할 내용을 작성해 주세요.");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      message("클립보드에 복사했어요.");
    } catch {
      setCopyFallback(text);
    }
  };
  // 파일 받기를 요청했으면 true(정리 도우미가 다음 단계를 켠다).
  const backup = (items: Work[]) => {
    try {
      const count = downloadWorks(items);
      message(
        count > 1
          ? t(
              "{n}개로 나눈 파일의 다운로드를 요청했어요. 브라우저의 여러 파일 다운로드를 허용하고 모두 보관해 주세요.",
              { n: count },
            )
          : "작품 JSON 파일의 다운로드를 요청했어요.",
      );
      return true;
    } catch (e) {
      message(
        errorText(
          e,
          t,
          t("파일을 만들지 못했어요. 불필요한 버전을 백업 후 정리해 주세요."),
        ),
      );
      return false;
    }
  };
  // 개인정보처럼 보이는 글이 있으면 보내기 전에 한 번 확인받는다.
  const guardSend = (items: Work[], send: () => void) => {
    if (!privacy) {
      // 아직 받지 못했으면 받은 뒤 확인한다. 받을 수 없으면 확인 없이 보내지 않고 알린다.
      void privacyTools().then(
        () => guardSend(items, send),
        () =>
          message(
            "개인정보 확인을 준비하지 못했어요. 잠시 뒤 다시 눌러 주세요.",
          ),
      );
      return;
    }
    const hits = privacy.scanWorks(items);
    if (!hits.length) return send();
    ask({
      title: "보내기 전에 확인해요",
      body: t(
        "개인정보처럼 보이는 글이 {n}곳 있어요: {list}. 실제 이름·전화번호·주소는 지우고 보내는 게 안전해요. 그래도 보낼까요?",
        {
          n: hits.length,
          list: hits
            .slice(0, 4)
            .map((h) => `${t(h.kind)}(${t(h.where)} · ${h.sample})`)
            .join(", "),
        },
      ),
      backup: [],
      action: send,
      label: "그대로 보내기",
    });
  };
  const exportAll = () => {
    // 접어 둔(이전 사용자) 작품은 넣지 않는다.
    const mine = worksRef.current.filter((w) => !hidden.includes(w.id));
    if (mine.length) backup(mine);
    else message("백업할 작품이 없어요.");
  };
  const ask = (d: Dialog) => setDialog(d);
  // 이 기기에 있는 선생님 미션보다 새 판이 파일에 담겨 왔을 때, 바꿀지 묻는다.
  const askMissionUpdate = (updates: MissionUpdate[], after?: () => void) =>
    ask({
      title: "선생님 미션의 새 판이 왔어요",
      body: t(
        "{list} — 이 기기의 미션을 새 판으로 바꿀까요? 이미 만든 작품은 그대로 남고, 새로 시작하는 작품부터 새 판을 써요.",
        {
          list: updates
            .map(
              (u) =>
                `「${u.incoming.title}」 ${u.stored.version ?? 1}판 → ${u.incoming.version ?? 1}판`,
            )
            .join(", "),
        },
      ),
      backup: [],
      action: () => {
        for (const u of updates) replaceCustomMission(u.incoming);
        message(
          t("선생님 미션 {n}개를 새 판으로 바꿨어요.", { n: updates.length }),
        );
        after?.();
      },
      label: "새 판으로 바꾸기",
    });
  const remove = (w: Work) =>
    ask({
      title: "이 작품을 삭제할까요?",
      body: t(
        "「{title}」의 현재 편집본, 버전 {n}개와 모든 검사 기록을 이 기기에서 삭제해요. 먼저 파일로 백업할 수 있어요.",
        { title: w.draft.title, n: w.versions.length },
      ),
      backup: [w],
      action: async () => {
        await flush();
        await deleteWork(w.id);
        histories.current.delete(w.id);
        forgetHistory(w.id);
        announceChange();
        pending.current.delete(w.id);
        setAll(worksRef.current.filter((t) => t.id !== w.id));
        if (lastId === w.id) {
          setLastId("");
          setting("last", "");
        }
        message("선택한 작품을 삭제했어요.");
      },
    });
  // 복사본 만들기: 지금 편집본을 그대로 옮긴 새 작품을 만든다. 원래 작품과 그 버전·평가는 건드리지 않는다.
  const duplicate = (w: Work) => {
    if (again(`copy:${w.id}`)) return;
    const stamp = now();
    // 이름이 길어도 ‘(복사본)’ 표시는 잘리지 않게 한다. 검사·실행 기록이 그대로 이어지도록 편집본의 이름표(revision)는 바꾸지 않는다.
    const tail = t("{title} (복사본)", { title: "" });
    const draft = {
      ...clone(w.draft),
      title:
        (w.draft.title || t("제목 없는 작품")).slice(
          0,
          LIMITS.short - tail.length,
        ) + tail,
    };
    persist({
      schemaVersion: w.schemaVersion,
      id: uid(),
      kind: w.kind,
      missionId: w.missionId,
      createdAt: stamp,
      updatedAt: stamp,
      editingLabel: "복사본 · 현재 편집본",
      draft,
      versions: [
        {
          id: uid(),
          label: "복사한 작품",
          at: stamp,
          reason: "다른 작품을 복사해 시작",
          data: clone(draft),
        },
      ],
      feedback: null,
      hintsUsed: 0,
      selfAssessment: null,
    });
    message(t("「{title}」을 만들었어요.", { title: draft.title }));
  };
  const clearAll = () =>
    ask({
      title: "이 앱의 데이터 전체를 삭제할까요?",
      body: t(
        "이 브라우저의 뚝딱 작품 {n}개와 모든 버전·학습 기록·모드 설정·학급 평가 목록을 삭제해요. 같은 주소의 다른 앱 데이터는 지우지 않아요.",
        { n: works.length },
      ),
      backup: works,
      action: async () => {
        await flush();
        await clearWorks();
        await clearClassSession().catch(() => {});
        forgetCustomMissions();
        // 고쳐 쓴 평가표도 기본으로 되돌린다(저장소의 값은 위에서 지웠다).
        void import("./lessonData").then((m) => m.resetRubric());
        histories.current.clear();
        forgetHistory();
        forgetViewState();
        announceChange();
        pending.current.clear();
        setAll([]);
        for (let i = localStorage.length - 1; i >= 0; i--) {
          const key = localStorage.key(i);
          if (key?.startsWith(APP_PREFIX)) localStorage.removeItem(key);
        }
        setHidden([]);
        setLastId("");
        setModeState("child");
        setDisplayState({ contrast: false, readable: false });
        setStorageError("");
        setStorageStatus("이 앱의 데이터 삭제됨");
        go("home");
      },
    });
  // 첫 모험을 했다는 표시와 스티커를 접어 두거나(다음 사용자 시작) 되돌린다(공용 기록 다시 열기).
  const foldHello = (fold: boolean) => {
    try {
      for (const name of ["hello", "helloSticker"]) {
        const [from, to] = fold
          ? [APP_PREFIX + name, `${APP_PREFIX}folded:${name}`]
          : [`${APP_PREFIX}folded:${name}`, APP_PREFIX + name];
        const v = localStorage.getItem(from);
        if (v === null) continue;
        localStorage.setItem(to, v);
        localStorage.removeItem(from);
      }
    } catch {
      // 옮기지 못해도 작품은 이미 접어 두었다.
    }
  };
  const nextUser = () =>
    ask({
      title: "다음 사용자를 시작할까요?",
      body: "기존 작품은 삭제하지 않지만 목록에서 접어 두고, 이어서 학습 연결을 비워요. 공용 기록은 내 작품 화면에서 명시적으로 다시 열 수 있어요. 다음 사용자는 새 미션부터 시작해요.",
      // 이미 접어 둔(그 전 사용자) 작품은 지금 사용자의 백업에 넣지 않는다.
      backup: works.filter((w) => !hidden.includes(w.id)),
      action: async () => {
        await flush();
        const ids = worksRef.current.map((w) => w.id);
        setting("hidden", ids);
        setting("last", "");
        // 다음 사용자가 이전 사용자의 편집을 되돌려 보지 않게 되돌리기 기록도 비운다.
        histories.current.clear();
        forgetHistory();
        setHidden(ids);
        setLastId("");
        // 이전 사용자가 열어 둔 친구 작품, 찾던 낱말, 첫 모험 스티커도 다음 사용자에게 넘기지 않는다.
        setPeerRequest(null);
        setPeerResponse(null);
        forgetViewState();
        // 첫 모험 표시는 접어 두었다가, 공용 기록을 다시 열면 되돌린다.
        foldHello(true);
        // 먼저 눌러 보는 화면이면 다음 사용자도 첫 모험부터 시작한다.
        go(flow === "play" ? "hello" : "home");
        message("다음 사용자는 새 작품으로 시작해요.");
      },
      label: "다음 사용자로 시작",
    });
  const saveVersion = (label: string) => {
    if (!active || blocked()) return;
    // 저장 단추를 잇달아 눌러도 같은 버전은 하나만 남기고, 두 번째 누름이 안내를 덮지 않게 한다.
    if (again(`version:${active.id}`)) return;
    if (active.versions.length >= LIMITS.versions) {
      message("버전은 작품당 30개까지예요. 파일로 백업해 주세요.");
      return;
    }
    if (!label.trim()) {
      message("버전 이름을 적어 주세요.");
      return;
    }
    const version: Version = {
      id: uid(),
      label: label.slice(0, LIMITS.short),
      at: now(),
      reason: active.draft.change.reason || "현재 학습 과정 보관",
      data: clone(active.draft),
    };
    const versions = [...active.versions, version];
    if (jsonBytes(versions) > LIMITS.historyBytes) {
      message(
        "수정 버전 묶음은 600KB까지예요. 파일 백업 후 새 작품으로 이어 가거나 불필요한 버전을 삭제해 주세요.",
      );
      return;
    }
    track(active);
    persist({ ...active, versions });
    message(
      t("「{label}」을 버전으로 저장 중이에요. 저장 상태를 확인해 주세요.", {
        label: version.label,
      }),
    );
  };
  const restore = (v: Version) => {
    if (!active || blocked()) return;
    if (active.versions.length >= LIMITS.versions) {
      message(
        "복원 전 편집본을 보존할 공간이 필요해요. 먼저 파일로 백업해 주세요.",
      );
      return;
    }
    const before: Version = {
      id: uid(),
      label: "복원 전 편집본",
      reason: "이전 버전을 복원하기 전 현재 내용 보존",
      at: now(),
      data: clone(active.draft),
    };
    const versions = [...active.versions, before];
    if (jsonBytes(versions) > LIMITS.historyBytes) {
      message(
        "복원 전 편집본을 보존할 공간이 부족해요. 먼저 파일로 백업하고 불필요한 버전을 삭제해 주세요.",
      );
      return;
    }
    setRuntimeEpoch((n) => n + 1);
    track(active);
    persist({
      ...active,
      draft: clone(v.data),
      editingLabel: `${v.label}에서 복원한 편집본`,
      versions,
    });
    message(
      "선택한 설정과 검사 기록을 복원했어요. 실행은 처음·정지 상태로 열려요.",
    );
  };
  const deleteChecks = (ids: string[]) => {
    if (!active || blocked()) return;
    ask({
      title: "선택한 학습 기록을 삭제할까요?",
      body: t(
        "「{title}」에서 선택한 검사 기록 {n}개를 현재 편집본과 저장 버전에서 삭제해요. 작품 설정과 나머지 기록은 유지돼요.",
        { title: active.draft.title, n: ids.length },
      ),
      backup: [active],
      action: () => {
        const filter = (d: Snapshot) => ({
          ...d,
          checks: d.checks.filter((c) => !ids.includes(c.id)),
        });
        track(active);
        persist({
          ...active,
          draft: filter(active.draft),
          versions: active.versions.map((v) => ({
            ...v,
            data: filter(v.data),
          })),
        });
      },
    });
  };
  // 힌트 사용과 자기 평가는 편집본이 아닌 작품 전체의 기록이라 되돌리기에 넣지 않는다.
  const updateWork = (patch: Partial<Work>) => {
    if (!active || readOnly) return;
    const current = worksRef.current.find((w) => w.id === active.id)!;
    persist({ ...current, ...patch });
  };
  const deleteVersion = (v: Version) => {
    if (!active || active.versions[0].id === v.id || blocked()) return;
    ask({
      title: "이 수정 버전을 삭제할까요?",
      body: t(
        "「{label}」의 저장된 설정과 검사 묶음을 삭제해요. 현재 편집본과 다른 버전은 유지돼요. 처음 시작 버전은 보존해요.",
        { label: v.label },
      ),
      backup: [active],
      action: () => {
        track(active);
        persist({
          ...active,
          versions: active.versions.filter((t) => t.id !== v.id),
        });
      },
    });
  };
  const applyPeer = async (target: Work, r: PeerResponse) => {
    let next: Work;
    try {
      const { applyPeerResponse } = await peerTools();
      next = applyPeerResponse(target, r);
    } catch (e) {
      // 작품 고르기 화면에서 부르면 바깥에 받아 줄 곳이 없으므로 여기서 알린다.
      message(
        `${t("가져오지 못했어요.")} ${errorText(e, t, t("내보낸 JSON 파일을 다시 선택해 주세요."))} ${t("기존 작품은 그대로예요.")}`,
      );
      return;
    }
    persist(next);
    setPeerResponse(null);
    go(`work/${target.id}/3`);
    message(
      t("{who}의 검사 결과를 ‘친구·교사 의견’ 기록으로 더했어요.", {
        who: r.reviewer.trim() || t("친구"),
      }),
    );
  };
  const importFile = async (file?: File) => {
    if (!file) return;
    try {
      // 미션 글을 다 받은 뒤에 연다. 그 전에 열면 파일 속 미션을 더할 곳이 아직 없다.
      await missionsReady;
      if (file.size > LIMITS.bytes)
        throw new Error("파일은 2MB 이하여야 해요.");
      const text = await file.text();
      let data: unknown = null;
      try {
        data = JSON.parse(text);
      } catch {
        // 아래 parseImport가 읽을 수 없는 파일이라고 알린다.
      }
      // 선생님이 나눠 준 미션 파일
      if ((data as { format?: unknown } | null)?.format === MISSION_FORMAT) {
        const incoming = parseMissionFile(data);
        const stored = missions.find((x) => x.id === incoming.id);
        if (stored && !isNewerMission(incoming, stored)) {
          message(
            t("「{title}」은 이미 같은 판이 이 기기에 있어요.", {
              title: incoming.title,
            }),
          );
          go(`mission/${stored.id}`);
          return;
        }
        if (stored) {
          askMissionUpdate([{ incoming, stored }], () =>
            go(`mission/${incoming.id}`),
          );
          return;
        }
        const m = saveCustomMission(incoming);
        message(
          t("선생님 미션 「{title}」을 미션 공작대에 더했어요.", {
            title: m.title,
          }),
        );
        go(`mission/${m.id}`);
        return;
      }
      // 선생님이 나눠 준 평가표: 이 기기의 자기 평가·포트폴리오가 같은 평가표를 쓴다.
      if (
        (data as { format?: unknown } | null)?.format === "ttukttak-vibe-rubric"
      ) {
        const { saveRubric } = await import("./lessonData");
        try {
          saveRubric((data as { rubric?: unknown }).rubric);
        } catch {
          throw new AppError("평가표 파일 형식을 알 수 없어요.");
        }
        dispatchEvent(new Event(TRANSLATION_EVENT));
        message(t("선생님 평가표를 이 기기에 저장했어요."));
        return;
      }
      // 선생님이 나눠 준 미션 묶음(코스): 담긴 선생님 미션을 먼저 더하고, 코스를 이 기기에 둔다.
      if ((data as { format?: unknown } | null)?.format === COURSE_FORMAT) {
        const { course, missions: list } = parseCourseFile(data);
        const updates: MissionUpdate[] = [];
        // parseCourseFile이 모두 검사했으므로 여기서부터 기기에 남긴다.
        adoptMissions(list, true, updates);
        saveCourse(course);
        message(
          t(
            "코스 「{title}」을 받았어요. 나의 미션 지도에서 순서대로 열어요.",
            {
              title: course.title,
            },
          ),
        );
        go("map");
        if (updates.length) askMissionUpdate(updates);
        return;
      }
      const { peerFileKind, validatePeerRequest, validatePeerResponse } =
        await peerTools();
      const peer = peerFileKind(data);
      if (peer === "request") {
        setPeerRequest(validatePeerRequest(data));
        go("peer");
        message(
          "친구 검사 요청 파일이에요. 친구 작품 검사하기 화면에서 열었어요.",
        );
        return;
      }
      if (peer === "response") {
        const r = validatePeerResponse(data);
        await flush();
        const target = worksRef.current.find(
          (w) => w.id === r.workId && !hidden.includes(w.id),
        );
        // 작품을 파일로 옮겨 이름표가 바뀌었으면 학생이 붙일 작품을 고른다.
        if (!target) {
          setPeerResponse(r);
          go("peer-apply");
          return;
        }
        await applyPeer(target, r);
        return;
      }
      // 작품 파일에 함께 담긴 선생님 미션을 먼저 이 기기에 더한다. 더 새로운 판이면 작품을 넣은 뒤 물어본다.
      const updates: MissionUpdate[] = [];
      adoptMissions(
        (data as { missions?: unknown } | null)?.missions,
        true,
        updates,
      );
      const { works: imported, undo } = parseImportWithUndo(text);
      await flush();
      await importWorks(imported);
      announceChange();
      setAll([...worksRef.current, ...imported]);
      // 파일에 함께 온 최근 되돌리기 단계를 새 작품에 붙인다.
      for (const [id, steps] of undo) {
        const h = historyOf(id);
        h.undo = steps;
        h.redo = [];
        saveHistory(id, h);
      }
      message(
        t("작품 {n}개를 새 ID의 복사본으로 가져왔어요.", {
          n: imported.length,
        }) + (undo.size ? ` ${t("최근 되돌리기 기록도 함께 왔어요.")}` : ""),
      );
      go("library");
      if (updates.length) askMissionUpdate(updates);
    } catch (e) {
      message(
        `${t("가져오지 못했어요.")} ${errorText(e, t, t("내보낸 JSON 파일을 다시 선택해 주세요."))} ${t("기존 작품은 그대로예요.")}`,
      );
    } finally {
      if (importInput.current) importInput.current.value = "";
    }
  };
  const visible = works.filter((w) => !hidden.includes(w.id));
  const lastWork = visible.find((w) => w.id === lastId);
  const navActive = ["home", "explore", "try", "share", "lesson"].includes(
    parts[0],
  )
    ? "home"
    : ["teacher", "prepare", "present", "kit"].includes(parts[0])
      ? "teacher"
      : [
            "library",
            "portfolio",
            "peer",
            "peer-apply",
            "wrapup",
            "bughunt",
            "growth",
            "compare",
          ].includes(parts[0])
        ? "library"
        : "missions";
  const step = Math.max(0, Math.min(4, Number(parts[2]) || 0));
  const pageName = t(
    parts[0] === "explore"
      ? "학생 체험하기"
      : parts[0] === "try"
        ? "3분 첫 체험"
        : parts[0] === "prepare"
          ? "교사 수업 준비"
          : parts[0] === "share"
            ? "QR 소개 카드"
            : parts[0] === "peer" || parts[0] === "peer-apply"
              ? "친구 작품 검사하기"
              : parts[0] === "present"
                ? "수업 진행 화면"
                : parts[0] === "wrapup"
                  ? "수업 끝 정리 도우미"
                  : parts[0] === "bughunt"
                    ? "버그 탐정 무한 연습"
                    : parts[0] === "kit"
                      ? "오늘 수업 키트"
                      : parts[0] === "map"
                        ? "나의 미션 지도"
                        : parts[0] === "compare"
                          ? "작품 나란히 비교"
                          : parts[0] === "growth"
                            ? "학기말 성장 포트폴리오"
                            : parts[0] === "receive"
                              ? "QR로 받기"
                              : navActive === "home"
                                ? "공작소 홈"
                                : navActive === "missions"
                                  ? "미션 공작대"
                                  : navActive === "library"
                                    ? "내 작품 선반"
                                    : "교사 자료실",
  );
  const pageTitle =
    parts[0] === "work" && active
      ? `${active.draft.title || t("제목 없는 작품")} · ${t(stageNames[step])}`
      : parts[0] === "mission" && mission
        ? mission.title
        : pageName;
  useEffect(() => {
    document.title = `${pageTitle} · ${translate(lang, "뚝딱 바이브 공작소")}`;
  }, [pageTitle, lang]);
  useEffect(() => {
    document.documentElement.lang =
      langs.find((l) => l.id === lang)?.html ?? "ko";
  }, [lang]);
  const titleRef = useRef(pageTitle);
  titleRef.current = pageTitle;
  // 화면이 바뀌면 화면 낭독기에 새 화면 이름을 알리고, 누른 버튼이 사라져
  // 초점을 잃었으면 본문으로 옮긴다.
  useEffect(() => {
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    setAnnounce(titleRef.current);
    // 새 화면 파일을 불러오는 동안에는 이전 화면이 숨겨진 채 남았다가 나중에 사라지므로,
    // 한 번만 보지 않고 잠시 동안 매 프레임 초점이 사라졌거나 숨겨진 요소에 있는지 확인한다.
    const until = performance.now() + 10000;
    const start = document.activeElement;
    const lost = (el: Element | null) =>
      !el ||
      el === document.body ||
      !el.isConnected ||
      !el.getClientRects().length;
    let frame = 0;
    const check = () => {
      const focused = document.activeElement;
      // 사용자가 새 화면의 다른 곳으로 초점을 옮겼으면 그대로 둔다.
      if (focused !== start && !lost(focused)) return;
      if (lost(focused)) {
        document.getElementById("main-content")?.focus({ preventScroll: true });
        return;
      }
      if (performance.now() < until) frame = requestAnimationFrame(check);
    };
    frame = requestAnimationFrame(check);
    return () => cancelAnimationFrame(frame);
    // 화면 경로가 바뀔 때만 알린다(제목은 그때의 최신 값을 읽는다).
  }, [route]);
  return (
    <LangContext.Provider value={lang}>
      <SendGuardContext.Provider value={guardSend}>
        <div
          className={`app mode-${mode}${parts[0] === "home" ? " home-screen" : ""}${parts[0] === "present" ? " present-screen" : ""}${parts[0] === "hello" || parts[0] === "play" ? " present-screen adventure-screen" : ""}`}
        >
          <a
            className="skip-link"
            href="#main-content"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("main-content")?.focus();
            }}
          >
            {t("본문으로 건너뛰기")}
          </a>
          <aside className="sidebar no-print">
            <button className="brand" onClick={() => go("home")}>
              <span className="brand-symbol">
                <Mascot mini />
              </span>
              <span>
                <b>뚝딱 바이브</b>
                <strong>공작소</strong>
              </span>
            </button>
            <span className="sidebar-label">{t("나의 작은 앱 만들기")}</span>
            <nav aria-label={t("주 메뉴")}>
              {[
                ["home", "home", "공작소 홈"],
                ["missions", "grid", "미션 공작대"],
                ["library", "folder", "내 작품 선반"],
                ["teacher", "book", "교사 자료실"],
              ].map(([path, icon, label]) => (
                <button
                  key={path}
                  className={navActive === path ? "active" : ""}
                  aria-current={navActive === path ? "page" : undefined}
                  onClick={() => go(path)}
                >
                  <Icon name={icon} />
                  {t(label)}
                  {navActive === path ? <span className="nav-dot" /> : null}
                </button>
              ))}
            </nav>
            <div className="sidebar-tip">
              <span className="tip-spark">✦</span>
              <b>{t("잘 고치는 것도 멋진 만들기예요.")}</b>
              <p>{t("한 번에 완벽하지 않아도 괜찮아요. 다시 해 봐요!")}</p>
              <button className="text-button" onClick={() => go("bughunt")}>
                {t("버그 탐정 도전")} <Icon name="arrow" size={16} />
              </button>
            </div>
            <div className="sidebar-footer">
              <Icon name="shield" size={17} />
              <span>
                {t("가입 없이, 내 기기에 저장")}
                <br />
                <small>{t("생각을 키우는 안전한 연습실")}</small>
              </span>
            </div>
          </aside>
          <div className="main-shell">
            <header className="topbar no-print">
              <div className="breadcrumbs">
                {t("나의 배움 공간")} <Icon name="chevron" size={13} />
                <b>{pageName}</b>
              </div>
              <div className="topbar-actions">
                <span
                  className={`save-state ${storageError ? "error" : ""}`}
                  role="status"
                >
                  <span className="status-dot" />
                  {t(storageStatus)}
                </span>
                <label className="mode-select">
                  <span className="sr-only">{t("안내 모드")}</span>
                  <select
                    aria-label={t("안내 모드")}
                    value={mode}
                    onChange={(e) => setMode(e.target.value as Mode)}
                  >
                    <option value="child">{t("어린이 모드")}</option>
                    <option value="easy">{t("쉬운 모드 (3~4학년)")}</option>
                    <option value="adult">{t("일반 입문자 모드")}</option>
                  </select>
                </label>
                <details className="view-menu">
                  <summary>{t("화면 보기")}</summary>
                  <div className="view-menu-panel">
                    <label className="checkbox">
                      <input
                        type="checkbox"
                        checked={display.contrast}
                        onChange={(e) =>
                          setDisplay({ ...display, contrast: e.target.checked })
                        }
                      />
                      {t("고대비 화면")}
                    </label>
                    <label className="checkbox">
                      <input
                        type="checkbox"
                        checked={display.readable}
                        onChange={(e) =>
                          setDisplay({ ...display, readable: e.target.checked })
                        }
                      />
                      {t("읽기 쉬운 글꼴 · 넓은 줄 간격")}
                    </label>
                    {mode === "adult" ? null : (
                      <label className="checkbox">
                        <input
                          type="checkbox"
                          checked={flowChoice === "plan"}
                          onChange={(e) => {
                            const v: Flow = e.target.checked ? "plan" : "play";
                            setFlowChoice(v);
                            setting("flow", v);
                          }}
                        />
                        {t("활동지 순서로 하기 (1→5단계)")}
                      </label>
                    )}
                    {/* 전자칠판·태블릿에서 주소창 없이 넓게 쓴다. 지원하지 않는 기기에서는 보이지 않는다. */}
                    {document.fullscreenEnabled ? (
                      <button
                        onClick={(e) => {
                          void (
                            document.fullscreenElement
                              ? document.exitFullscreen()
                              : document.documentElement.requestFullscreen()
                          )?.catch(() => {});
                          const menu = e.currentTarget.closest("details")!;
                          menu.open = false;
                          menu.querySelector("summary")?.focus();
                        }}
                      >
                        {t("전체 화면 켜기·끄기")}
                      </button>
                    ) : null}
                  </div>
                </details>
                <label className="mode-select lang-select">
                  <span className="sr-only">언어 · Language</span>
                  <select
                    aria-label="언어 · Language"
                    value={lang}
                    onChange={(e) => setLang(e.target.value as Lang)}
                  >
                    {langs.map((l) => (
                      <option key={l.id} value={l.id} lang={l.html}>
                        {l.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </header>
            <main id="main-content" tabIndex={-1}>
              {updateReady ? (
                <div role="status" className="update-banner no-print">
                  <p>
                    {t(
                      "새 버전이 준비됐어요. 지금 편집 내용을 저장한 뒤 새로고침하면 적용돼요.",
                    )}
                  </p>
                  <div className="button-row">
                    <button
                      className="primary"
                      onClick={async () => {
                        await flush();
                        location.reload();
                      }}
                    >
                      {t("저장하고 새로고침")}
                    </button>
                    <button onClick={() => setUpdateReady(false)}>
                      {t("나중에")}
                    </button>
                  </div>
                </div>
              ) : null}
              {storageError ? (
                <div role="alert" className="storage-error no-print">
                  <p>
                    {storageError
                      .split("\n")
                      .map((x, i) => (i ? x : t(x)))
                      .join(" ")}
                  </p>
                  <div className="button-row">
                    <button onClick={() => void flush()}>
                      {t("저장 다시 시도")}
                    </button>
                    <button disabled={!works.length} onClick={exportAll}>
                      {t("편집 내용 파일로 내보내기")}
                    </button>
                  </div>
                </div>
              ) : null}
              {unreadable.length && !loading ? (
                <div role="alert" className="warning no-print">
                  <p>
                    {t(
                      "이 기기에 읽지 못한 기록이 {n}개 있어요. 더 새로운 앱에서 만들었거나 손상된 기록일 수 있어요. 나머지 작품은 그대로 쓸 수 있고, 읽지 못한 기록은 지우지 않았어요.",
                      { n: unreadable.length },
                    )}
                  </p>
                  <button
                    onClick={() =>
                      downloadText(
                        "뚝딱-읽지-못한-기록.json",
                        JSON.stringify(unreadable),
                        "application/json",
                      )
                    }
                  >
                    {t("읽지 못한 기록 원본 내려받기")}
                  </button>
                </div>
              ) : null}
              <ErrorBoundary
                resetKey={`${route}:${runtimeEpoch}`}
                onLibrary={() => go("library")}
              >
                <Suspense
                  fallback={
                    <p role="status" className="empty">
                      {t("화면을 불러오고 있어요…")}
                    </p>
                  }
                >
                  {loading ? (
                    <div className="empty">
                      <p>{t("이 기기의 작품을 불러오고 있어요…")}</p>
                    </div>
                  ) : parts[0] === "home" ? (
                    <Home {...{ mode, setMode, lastWork, go, create }} />
                  ) : parts[0] === "missions" ? (
                    flow === "play" && !parts[1] ? (
                      // 먼저 눌러 보는 흐름에서는 모험 지도가 미션의 첫 화면이다. 목록은 버튼으로 연다.
                      <MissionMap
                        works={visible}
                        go={go}
                        listPath="missions/all"
                      />
                    ) : (
                      <Missions filter={parts[1]} works={visible} go={go} />
                    )
                  ) : parts[0] === "explore" ? (
                    <Explore go={go} />
                  ) : parts[0] === "try" ? (
                    <QuickTry
                      key={parts[1] ?? "start"}
                      go={go}
                      create={create}
                      found={parts[1] === "fix"}
                    />
                  ) : parts[0] === "prepare" ? (
                    <Prepare go={go} />
                  ) : parts[0] === "lesson" &&
                    /^[1-8]$/.test(parts[1] ?? "") ? (
                    <LessonLanding number={Number(parts[1])} go={go} />
                  ) : parts[0] === "share" ? (
                    <Suspense
                      fallback={
                        <p role="status">소개 카드를 준비하고 있어요…</p>
                      }
                    >
                      <SharePage go={go} copy={copy} />
                    </Suspense>
                  ) : parts[0] === "mission" && mission ? (
                    <MissionDetail
                      mission={mission}
                      create={create}
                      share={copy}
                    />
                  ) : parts[0] === "teacher" ? (
                    <Teacher
                      works={works}
                      create={create}
                      go={go}
                      copy={copy}
                      message={message}
                    />
                  ) : parts[0] === "present" && mission ? (
                    <Present
                      mission={mission}
                      lessonNumber={
                        /^[1-8]$/.test(parts[2] ?? "")
                          ? Number(parts[2])
                          : undefined
                      }
                      go={go}
                    />
                  ) : parts[0] === "peer-apply" ? (
                    <PeerApply
                      response={peerResponse}
                      works={visible}
                      apply={(w) => {
                        try {
                          void applyPeer(w, peerResponse!);
                        } catch (e) {
                          message(
                            `${t("합치지 못했어요.")} ${errorText(e, t, "")}`,
                          );
                        }
                      }}
                      cancel={() => {
                        setPeerResponse(null);
                        go("library");
                      }}
                    />
                  ) : parts[0] === "peer" ? (
                    <PeerCheck
                      request={peerRequest}
                      setRequest={setPeerRequest}
                      message={message}
                    />
                  ) : parts[0] === "receive" && parts[1] ? (
                    <Receive
                      key={parts[1]}
                      code={parts[1]}
                      receiveWork={receiveWork}
                      receiveFeedback={(p) => {
                        const target = worksRef.current.find(
                          (w) => w.id === p.workId && !hidden.includes(w.id),
                        );
                        if (!target) return false;
                        persist({ ...target, feedback: p.feedback });
                        go(`portfolio/${target.id}`);
                        message(t("선생님 평가를 받았어요."));
                        return true;
                      }}
                      receivePeer={(p) => {
                        setPeerRequest(p.request);
                        go("peer");
                        message(
                          "친구 작품을 열었어요. 먼저 예상하고 직접 눌러 보세요.",
                        );
                      }}
                      go={go}
                    />
                  ) : parts[0] === "compare" ? (
                    <CompareWorks works={visible} go={go} />
                  ) : parts[0] === "growth" ? (
                    <Growth works={visible} go={go} />
                  ) : parts[0] === "map" ? (
                    <MissionMap works={visible} go={go} />
                  ) : parts[0] === "kit" && /^[1-8]$/.test(parts[1] ?? "") ? (
                    <LessonKit number={Number(parts[1])} go={go} />
                  ) : parts[0] === "bughunt" ? (
                    <BugHunt works={visible} start={startBugHunt} go={go} />
                  ) : parts[0] === "wrapup" ? (
                    <WrapUp
                      works={visible}
                      saved={storageStatus === "기기에 저장됨"}
                      backup={() => backup(visible)}
                      nextUser={nextUser}
                      clearAll={clearAll}
                      go={go}
                    />
                  ) : parts[0] === "library" ? (
                    <Library
                      works={visible}
                      go={go}
                      exportAll={() =>
                        guardSend(visible, () => backup(visible))
                      }
                      importFile={() => importInput.current?.click()}
                      remove={remove}
                      duplicate={duplicate}
                      nextUser={nextUser}
                      clearAll={clearAll}
                      hiddenCount={works.length - visible.length}
                      message={message}
                      reveal={() => {
                        setHidden([]);
                        setting("hidden", []);
                        foldHello(false);
                      }}
                    />
                  ) : parts[0] === "hello" ? (
                    <Hello
                      start={(id) => {
                        const next = id && missions.find((x) => x.id === id);
                        if (next) create(next);
                        else go("missions");
                      }}
                      exit={() => go("home")}
                      lang={lang}
                      setLang={setLang}
                    />
                  ) : parts[0] === "play" && active && mission ? (
                    <Adventure
                      key={active.id + runtimeEpoch}
                      work={active}
                      mission={mission}
                      edit={edit}
                      updateWork={updateWork}
                      go={go}
                      start={(next) => create(next)}
                    />
                  ) : parts[0] === "work" && active && mission ? (
                    <Workspace
                      key={active.id + runtimeEpoch}
                      work={active}
                      mission={mission}
                      {...{
                        step,
                        mode,
                        flow,
                        go,
                        edit,
                        copy,
                        message,
                        saveVersion,
                        restore,
                        deleteChecks,
                        deleteVersion,
                        readOnly,
                      }}
                      takeOver={lock.takeOver}
                      updateWork={updateWork}
                      undo={
                        undoHistory?.undo.length
                          ? () => moveInHistory("undo")
                          : undefined
                      }
                      redo={
                        undoHistory?.redo.length
                          ? () => moveInHistory("redo")
                          : undefined
                      }
                      exportWork={() =>
                        guardSend([active], () => backup([active]))
                      }
                    />
                  ) : parts[0] === "portfolio" && active ? (
                    <Portfolio
                      work={active}
                      go={go}
                      exportWork={() =>
                        guardSend([active], () => backup([active]))
                      }
                      message={message}
                    />
                  ) : folded ? (
                    <Empty title={t("이전 사용자의 작품이에요")}>
                      <p>
                        {t(
                          "다음 사용자를 시작해서 이 작품은 접어 두었어요. 내 작품이 맞다면 작품 선반에서 ‘공용 기기 기록을 명시적으로 열기’를 눌러 주세요.",
                        )}
                      </p>
                      <div className="button-row">
                        <button
                          className="primary"
                          onClick={() => go("missions")}
                        >
                          {t("새 미션 고르기")}
                        </button>
                        <button onClick={() => go("library")}>
                          {t("작품 선반으로")}
                        </button>
                      </div>
                    </Empty>
                  ) : (
                    <Empty title={t("이 작품이나 미션을 찾을 수 없어요")}>
                      <p>
                        {t(
                          "현재 브라우저에 저장된 작품 목록을 확인하거나 작품 파일을 가져와 주세요.",
                        )}
                      </p>
                      <button onClick={() => go("library")}>
                        {t("작품 선반으로")}
                      </button>
                    </Empty>
                  )}
                </Suspense>
              </ErrorBoundary>
            </main>
            <footer className="page-footer no-print">
              <span>{t("뚝딱 바이브 공작소")}</span>
              <span>{t("정답을 만드는 시간보다, 생각을 키우는 시간.")}</span>
              <p className="ys-credit">
                © 2026 엽쌤. All rights reserved. ·{" "}
                <a
                  href="https://gmlduqzhd123-lab.github.io/YScode/"
                  target="_blank"
                  rel="noopener"
                >
                  {t("엽쌤의 다른 앱 보기 →")}
                </a>
              </p>
            </footer>
          </div>
          <input
            className="sr-only"
            tabIndex={-1}
            ref={importInput}
            type="file"
            accept=".json,application/json"
            aria-label={t("작품 JSON 파일")}
            onChange={(e) => void importFile(e.target.files?.[0])}
          />
          {toast ? (
            <div className="toast no-print" role="status">
              <span>{t(toast)}</span>
              <button aria-label={t("알림 닫기")} onClick={() => setToast("")}>
                ×
              </button>
            </div>
          ) : null}
          <dialog
            ref={dialogRef}
            aria-labelledby="app-dialog-title"
            onCancel={() => {
              setDialog(null);
              setCopyFallback(null);
            }}
            className="app-dialog"
          >
            {copyFallback !== null ? (
              <>
                <h2 id="app-dialog-title">
                  {t("직접 선택해서 복사해 주세요")}
                </h2>
                <p>
                  {t(
                    "브라우저가 클립보드 쓰기를 허용하지 않았어요. 아래 내용을 선택한 뒤 Ctrl+C 또는 기기의 복사 메뉴를 사용해 주세요.",
                  )}
                </p>
                <Field
                  area
                  label={t("복사할 내용")}
                  value={copyFallback}
                  onChange={setCopyFallback}
                />
                <div className="button-row">
                  <button
                    onClick={() =>
                      dialogRef.current?.querySelector("textarea")?.select()
                    }
                  >
                    {t("내용 전체 선택")}
                  </button>
                  <button
                    className="primary"
                    onClick={() => setCopyFallback(null)}
                  >
                    {t("닫기")}
                  </button>
                </div>
              </>
            ) : dialog ? (
              <>
                <h2 id="app-dialog-title">{t(dialog.title)}</h2>
                <p>{t(dialog.body)}</p>
                <div className="button-row">
                  {dialog.backup.length ? (
                    <button onClick={() => backup(dialog.backup)}>
                      <Icon name="download" />
                      {t("삭제 전 파일 백업")}
                    </button>
                  ) : null}
                  <button disabled={dialogBusy} onClick={() => setDialog(null)}>
                    {t("취소")}
                  </button>
                  <button
                    className="danger"
                    disabled={dialogBusy}
                    onClick={async () => {
                      setDialogBusy(true);
                      try {
                        await dialog.action();
                        setDialog(null);
                      } catch (e) {
                        message(
                          `${t("처리하지 못했어요. 다시 시도해 주세요.")} ${errorText(e, t, "")}`,
                        );
                      } finally {
                        setDialogBusy(false);
                      }
                    }}
                  >
                    {dialogBusy
                      ? t("처리 중…")
                      : t(dialog.label ?? "대상 삭제")}
                  </button>
                </div>
              </>
            ) : null}
          </dialog>
          <p className="sr-only" role="status" aria-live="polite">
            {announce}
          </p>
        </div>
      </SendGuardContext.Provider>
    </LangContext.Provider>
  );
}
