import { describe, it, expect } from "vitest";
import { josa, translate } from "../src/i18n";
import { validateMission } from "../src/customMissions";
import { missions } from "../src/data";
describe("값에 맞는 조사 고르기", () => {
  it("한글은 받침으로, 숫자는 읽는 소리로 고른다", () => {
    expect(josa("나무", "은")).toBe("는");
    expect(josa("구름", "는")).toBe("은");
    expect(josa("하늘", "가")).toBe("이");
    expect(josa("바다", "이")).toBe("가");
    expect(josa("4", "과")).toBe("와");
    expect(josa("6", "와")).toBe("과");
    expect(josa("10", "가")).toBe("이");
    expect(josa("저금통(원)", "가")).toBe("이");
    // ‘로’는 받침이 없거나 ㄹ 받침일 때, 그 밖에는 ‘으로’
    expect(josa("하늘", "으로")).toBe("로");
    expect(josa("바다", "으로")).toBe("로");
    expect(josa("구름", "로")).toBe("으로");
    expect(josa("7", "으로")).toBe("로");
    expect(josa("3", "로")).toBe("으로");
    // 알 수 없는 글자(영어 등)나 조사가 아닌 말은 그대로 둔다.
    expect(josa("Sky", "은")).toBe("은");
    expect(josa("나무", "도")).toBe("도");
  });
  it("문장에 값을 넣을 때 바로 뒤의 조사를 맞춘다", () => {
    expect(translate("ko", "「{item}」이 빠짐", { item: "바다" })).toBe(
      "「바다」가 빠짐",
    );
    expect(translate("ko", "{v}과 같으면", { v: 4 })).toBe("4와 같으면");
    expect(
      translate("ko", "{name}이 {change}을 더", { name: "점수", change: "+3" }),
    ).toBe("점수가 +3을 더");
    // 조사 뒤에 글자가 이어지면 조사가 아니므로 건드리지 않는다.
    expect(translate("ko", "{n}이상", { n: 5 })).toBe("5이상");
    expect(translate("ko", "{a}로봇", { a: "구름" })).toBe("구름로봇");
  });
});
describe("친구 미션 이름표", () => {
  it("친구가 만든 미션은 표시를 간직하고, 그 밖의 값은 버린다", () => {
    const base = {
      title: "친구 문제",
      goal: "목표",
      prediction: "질문",
      task: "할 일",
      tests: [{ label: "확인", expected: "결과" }],
      hints: ["힌트"],
      closing: "마무리",
      starter: missions[0].starter,
    };
    expect(validateMission({ ...base, by: "friend" }).by).toBe("friend");
    expect(validateMission({ ...base, by: "teacher" })).not.toHaveProperty(
      "by",
    );
    expect(validateMission(base)).not.toHaveProperty("by");
  });
});
