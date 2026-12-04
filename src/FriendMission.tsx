import "./late.css";
import { useState } from "react";
import type { Work } from "./model";
import { LIMITS } from "./model";
import { Field, Icon } from "./ui";
import { useT } from "./i18n";
import { useSendGuard } from "./sendGuard";
import { missionFile, validateMission } from "./customMissions";
import { diagnose } from "./diagnose";
import { downloadText } from "./storage";
import { errorText } from "./appError";
// 친구에게 미션 내기: 내 작품의 지금 설정을 시작 작품으로 삼아, 질문과 할 일을 적은 미션 파일을 만든다.
// 친구는 작품 선반의 ‘파일 가져오기’로 열어 미션 목록에서 시작한다. 학습 기록은 들어가지 않는다.
export function FriendMission({
  work: w,
  message,
}: {
  work: Work;
  message: (s: string) => void;
}) {
  const t = useT();
  const guard = useSendGuard();
  const d = w.draft;
  const [title, setTitle] = useState("");
  const [prediction, setPrediction] = useState("");
  const [task, setTask] = useState("");
  const [expected, setExpected] = useState("");
  const make = () => {
    try {
      const mission = validateMission({
        title: title.trim() || d.title,
        goal: d.promise.problem,
        prediction,
        task,
        tests: [{ label: t("친구가 낸 확인"), expected }],
        hints: [t("설정을 하나씩 바꿔 보며 무엇이 달라지는지 살펴봐요.")],
        closing: t("친구의 앱은 어떤 규칙으로 움직였나요?"),
        // 맞춤 힌트가 찾는 문제가 남아 있으면 ‘버그 찾기’ 미션이 된다.
        learningError: diagnose(d.config).length > 0,
        starter: d.config,
        by: "friend",
      });
      guard([w], () => {
        downloadText(
          `친구미션-${mission.title}.json`,
          missionFile(mission),
          "application/json",
        );
        message(
          t(
            "미션 파일을 만들었어요. 친구가 작품 선반의 ‘파일 가져오기’로 열면 미션 목록에 생겨요.",
          ),
        );
      });
    } catch (e) {
      message(errorText(e, t, t("미션 파일을 만들지 못했어요.")));
    }
  };
  return (
    <details className="note friend-mission">
      <summary>
        <b>{t("친구에게 미션 내기")}</b> {t("(하고 싶을 때만)")}
      </summary>
      <p>
        {t(
          "지금 내 앱이 친구의 시작 작품이 돼요. 친구가 풀 질문과 할 일을 적어 미션 파일로 보내요. 내 기록은 들어가지 않아요.",
        )}
      </p>
      <Field
        label={t("미션 이름")}
        max={LIMITS.short}
        value={title}
        placeholder={d.title}
        onChange={setTitle}
      />
      <Field
        label={t("친구가 먼저 예상할 질문")}
        max={LIMITS.promise}
        value={prediction}
        placeholder={t("예: 같은 답을 두 번 누르면 점수는 몇 점일까?")}
        onChange={setPrediction}
      />
      <Field
        label={t("친구가 할 일")}
        max={LIMITS.promise}
        value={task}
        placeholder={t("예: 점수가 두 번 오르지 않게 고쳐 줘.")}
        onChange={setTask}
      />
      <Field
        label={t("이렇게 되면 성공")}
        max={LIMITS.checkText}
        value={expected}
        placeholder={t("예: 같은 답을 또 눌러도 1점 그대로다.")}
        onChange={setExpected}
      />
      <button
        type="button"
        disabled={!prediction.trim() || !task.trim() || !expected.trim()}
        onClick={make}
      >
        <Icon name="download" />
        {t("친구 미션 파일 만들기")}
      </button>
    </details>
  );
}
