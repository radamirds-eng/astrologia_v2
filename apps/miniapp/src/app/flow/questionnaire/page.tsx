"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FooterActionBar, ScreenHeader } from "@/components/miniapp/Wireframe";
import { getDraft, updateDraft } from "@/features/miniapp/state";
import { getBrandName, getMiniAppCopy } from "@/features/miniapp/runtime";

export default function QuestionnairePage() {
  const router = useRouter();
  const [form, setForm] = useState(() => getDraft());
  const copy = getMiniAppCopy();

  return (
    <div className="wireframe-page">
      <ScreenHeader title={getBrandName()} backHref="/flow/birth-step-2" balanceLabel="₽ 0" />
      <div className="wireframe-content">
        <section className="wireframe-form-section">
          <h1 className="wireframe-page-title">{copy.flow.questionnaireTitle}</h1>
          <p className="wireframe-page-subtitle">{copy.flow.questionnaireSubtitle}</p>

          <label className="wireframe-field">
            <span>Ваш личный запрос или вопрос к астрологу</span>
            <textarea
              rows={4}
              placeholder="Опишите ситуацию или задайте конкретный вопрос..."
              value={form.personal_request}
              onChange={(event) => setForm({ ...form, personal_request: event.target.value })}
            />
          </label>

          <div className="wireframe-card">
            <h2 className="wireframe-card-title">Короткий опросник</h2>

            <label className="wireframe-field">
              <span>Оцените ваш уровень энергии в данный момент:</span>
              <div className="wireframe-choice-row">
                {["1", "2", "3", "4", "5"].map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={form.questionnaire_answers.energyLevel === value ? "wireframe-choice active" : "wireframe-choice"}
                    onClick={() =>
                      setForm({
                        ...form,
                        questionnaire_answers: { ...form.questionnaire_answers, energyLevel: value }
                      })
                    }
                  >
                    {value}
                  </button>
                ))}
              </div>
            </label>

            <label className="wireframe-field">
              <span>Основная сфера фокуса сейчас:</span>
              <div className="wireframe-chip-row">
                {["Карьера", "Отношения", "Здоровье", "Финансы"].map((value) => (
                  <button
                    key={value}
                    type="button"
                    className={form.questionnaire_answers.focusArea === value ? "wireframe-chip active" : "wireframe-chip"}
                    onClick={() =>
                      setForm({
                        ...form,
                        questionnaire_answers: { ...form.questionnaire_answers, focusArea: value }
                      })
                    }
                  >
                    {value}
                  </button>
                ))}
              </div>
            </label>

            <label className="wireframe-field">
              <span>Насколько вы готовы к изменениям?</span>
              <select
                value={form.questionnaire_answers.changeReadiness}
                onChange={(event) =>
                  setForm({
                    ...form,
                    questionnaire_answers: {
                      ...form.questionnaire_answers,
                      changeReadiness: event.target.value
                    }
                  })
                }
              >
                <option>Осторожен, предпочитаю стабильность</option>
                <option>Открыт, но с опаской</option>
                <option>Готов к кардинальным переменам</option>
              </select>
            </label>
          </div>
        </section>
      </div>

      <FooterActionBar>
        <button
          type="button"
          className="wireframe-button wireframe-button-primary"
          onClick={() => {
            updateDraft(form);
            router.push("/flow/confirmation");
          }}
        >
          Далее
        </button>
      </FooterActionBar>
    </div>
  );
}
