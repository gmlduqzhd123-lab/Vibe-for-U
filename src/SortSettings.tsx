import "./late.css";
import type { RuleCondition, SortConfig } from "./model";
import { LIMITS } from "./model";
import { Field, Icon } from "./ui";
import { useT } from "./i18n";
import { renameBasket } from "./engines";
// 분류 앱의 설정: 비교하는 특징, 카드(값과 들어갈 바구니), 바구니 조건(위에서부터 확인)과 나머지 바구니.
export function SortSettings({
  config,
  onChange,
}: {
  config: SortConfig;
  onChange: (c: SortConfig) => void;
}) {
  const t = useT();
  const edit = (patch: Partial<SortConfig>) =>
    onChange({ ...config, ...patch });
  const num = (v: string) =>
    Math.max(-10000, Math.min(10000, Math.round(Number(v) || 0)));
  const { bins, cards } = config;
  const move = (i: number, step: number) => {
    const next = [...bins];
    [next[i], next[i + step]] = [next[i + step], next[i]];
    edit({ bins: next });
  };
  const setCard = (i: number, patch: Partial<SortConfig["cards"][number]>) =>
    edit({ cards: cards.map((x, j) => (j === i ? { ...x, ...patch } : x)) });
  const setBin = (i: number, patch: Partial<SortConfig["bins"][number]>) =>
    edit({ bins: bins.map((x, j) => (j === i ? { ...x, ...patch } : x)) });
  const names = [...bins.map((b) => b.name), config.otherwise];
  return (
    <div className="settings">
      <Field
        label={t("비교하는 특징 이름")}
        max={40}
        value={config.property}
        onChange={(property) => edit({ property })}
      />
      <Field
        label={t("둘째 특징 이름 (비우면 특징 하나로만 나눠요)")}
        max={40}
        value={config.property2 ?? ""}
        hint={t(
          "둘째 특징을 적으면 바구니 조건에 ‘그리고’·‘또는’으로 둘째 조건을 붙일 수 있어요.",
        )}
        onChange={(v) => edit({ property2: v || undefined })}
      />
      <h4>{t("바구니 · 위에서부터 확인하고 처음 맞는 바구니에 넣어요")}</h4>
      {bins.map((b, i) => (
        <fieldset className="rule-edit" key={i}>
          <legend>{t("바구니 {n}", { n: i + 1 })}</legend>
          <Field
            label={t("바구니 {n} 이름", { n: i + 1 })}
            max={LIMITS.short}
            value={b.name}
            onChange={(name) => onChange(renameBasket(config, i, name))}
          />
          <div className="form-grid">
            <label className="field">
              <span>{t("바구니 {n} 조건 종류", { n: i + 1 })}</span>
              <select
                value={b.when}
                onChange={(e) =>
                  setBin(i, { when: e.target.value as RuleCondition })
                }
              >
                <option value="gte">{t("이상이면 (≥)")}</option>
                <option value="lte">{t("이하이면 (≤)")}</option>
                <option value="eq">{t("같으면 (=)")}</option>
              </select>
            </label>
            <label className="field">
              <span>{t("바구니 {n} 기준 값", { n: i + 1 })}</span>
              <input
                type="number"
                value={b.value}
                onChange={(e) => setBin(i, { value: num(e.target.value) })}
              />
            </label>
          </div>
          {config.property2 ? (
            <div className="form-grid">
              <label className="field">
                <span>{t("바구니 {n} 둘째 조건 잇기", { n: i + 1 })}</span>
                <select
                  value={b.second?.op ?? ""}
                  onChange={(e) =>
                    setBin(i, {
                      second: e.target.value
                        ? {
                            when: "gte",
                            value: 1,
                            ...b.second,
                            op: e.target.value as "and" | "or",
                          }
                        : undefined,
                    })
                  }
                >
                  <option value="">{t("둘째 조건 없음")}</option>
                  <option value="and">{t("그리고 (둘 다 맞아야)")}</option>
                  <option value="or">{t("또는 (하나만 맞아도)")}</option>
                </select>
              </label>
              {b.second ? (
                <>
                  <label className="field">
                    <span>{t("바구니 {n} 둘째 조건 종류", { n: i + 1 })}</span>
                    <select
                      value={b.second.when}
                      onChange={(e) =>
                        setBin(i, {
                          second: {
                            ...b.second!,
                            when: e.target.value as RuleCondition,
                          },
                        })
                      }
                    >
                      <option value="gte">{t("이상이면 (≥)")}</option>
                      <option value="lte">{t("이하이면 (≤)")}</option>
                      <option value="eq">{t("같으면 (=)")}</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>
                      {t("바구니 {n} 둘째 기준 값 ({name})", {
                        n: i + 1,
                        name: config.property2,
                      })}
                    </span>
                    <input
                      type="number"
                      value={b.second.value}
                      onChange={(e) =>
                        setBin(i, {
                          second: {
                            ...b.second!,
                            value: num(e.target.value),
                          },
                        })
                      }
                    />
                  </label>
                </>
              ) : null}
            </div>
          ) : null}
          <div className="button-row">
            <button
              type="button"
              disabled={i === 0}
              onClick={() => move(i, -1)}
            >
              {t("바구니 {n} 위로", { n: i + 1 })}
            </button>
            <button
              type="button"
              disabled={i === bins.length - 1}
              onClick={() => move(i, 1)}
            >
              {t("바구니 {n} 아래로", { n: i + 1 })}
            </button>
            {bins.length > 1 ? (
              <button
                type="button"
                className="danger-text"
                onClick={() => edit({ bins: bins.filter((_, j) => j !== i) })}
              >
                <Icon name="trash" />
                {t("바구니 {n} 삭제", { n: i + 1 })}
              </button>
            ) : null}
          </div>
        </fieldset>
      ))}
      <button
        type="button"
        disabled={bins.length >= LIMITS.choices}
        onClick={() =>
          edit({
            bins: [...bins, { name: t("새 바구니"), when: "gte", value: 10 }],
          })
        }
      >
        <Icon name="plus" />
        {t("바구니 추가")}
      </button>
      <Field
        label={t("나머지 바구니 이름 (어떤 조건에도 맞지 않을 때)")}
        max={LIMITS.short}
        value={config.otherwise}
        onChange={(name) => onChange(renameBasket(config, -1, name))}
      />
      {/* 카드가 많으면 설정이 길어지므로 접을 수 있게 묶는다. */}
      <details className="settings-group" open>
        <summary>
          {t("카드 (1~12장)")} · {t("지금 {n}장", { n: cards.length })}
        </summary>
        {cards.map((c, i) => (
          <div className="form-grid sort-card-edit" key={i}>
            <Field
              label={t("카드 {n} 이름", { n: i + 1 })}
              max={LIMITS.short}
              value={c.label}
              onChange={(label) => setCard(i, { label })}
            />
            <label className="field">
              <span>
                {t("카드 {n} {name}", { n: i + 1, name: config.property })}
              </span>
              <input
                type="number"
                value={c.value}
                onChange={(e) => setCard(i, { value: num(e.target.value) })}
              />
            </label>
            {config.property2 ? (
              <label className="field">
                <span>
                  {t("카드 {n} {name}", { n: i + 1, name: config.property2 })}
                </span>
                <input
                  type="number"
                  value={c.value2 ?? 0}
                  onChange={(e) => setCard(i, { value2: num(e.target.value) })}
                />
              </label>
            ) : null}
            <label className="field">
              <span>{t("카드 {n} · 들어갈 바구니", { n: i + 1 })}</span>
              <select
                value={names.includes(c.expect) ? c.expect : ""}
                onChange={(e) => setCard(i, { expect: e.target.value })}
              >
                {names.includes(c.expect) ? null : (
                  <option value="">{t("바구니를 골라 주세요")}</option>
                )}
                {names.map((n, k) => (
                  <option key={k} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            {cards.length > 1 ? (
              <button
                type="button"
                className="danger-text"
                onClick={() => edit({ cards: cards.filter((_, j) => j !== i) })}
              >
                <Icon name="trash" />
                {t("카드 {n} 삭제", { n: i + 1 })}
              </button>
            ) : null}
          </div>
        ))}
        <button
          type="button"
          disabled={cards.length >= 12}
          onClick={() =>
            edit({
              cards: [
                ...cards,
                { label: t("새 카드"), value: 0, expect: config.otherwise },
              ],
            })
          }
        >
          <Icon name="plus" />
          {t("카드 추가")}
        </button>
      </details>
    </div>
  );
}
