"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { FooterActionBar, ScreenHeader } from "@/components/miniapp/Wireframe";
import { trackEvent } from "@/features/analytics/analyticsClient";
import { getDraft, updateDraft } from "@/features/miniapp/state";
import { getBrandName, getDefaultDraft } from "@/features/miniapp/runtime";

export default function BirthStepOnePage() {
  const router = useRouter();
  const [form, setForm] = useState(() => getDraft() ?? getDefaultDraft());
  const formStartTrackedRef = useRef(false);

  useEffect(() => {
    if (formStartTrackedRef.current) {
      return;
    }

    formStartTrackedRef.current = true;
    trackEvent({ eventName: "form_start", productType: form.product_type });
  }, [form.product_type]);

  return (
    <div className="wireframe-page">
      <ScreenHeader title={getBrandName()} backHref="/reports" balanceLabel="₽ 0" />
      <div className="wireframe-content">
        <div className="wireframe-progress">
          <div className="wireframe-row-between">
            <span>Шаг 1 из 3</span>
            <span>Основная информация</span>
          </div>
          <div className="wireframe-progress-bar">
            <span style={{ width: "33%" }} />
          </div>
        </div>

        <section className="wireframe-form-section">
          <h1 className="wireframe-page-title">Основная информация</h1>

          <label className="wireframe-field">
            <span>Имя</span>
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </label>

          <label className="wireframe-field">
            <span>Пол</span>
            <select value={form.gender} onChange={(event) => setForm({ ...form, gender: event.target.value })}>
              <option>Мужской</option>
              <option>Женский</option>
            </select>
          </label>

          <label className="wireframe-field">
            <span>Язык интерфейса</span>
            <select value={form.language} onChange={(event) => setForm({ ...form, language: event.target.value })}>
              <option>Русский</option>
              <option>English</option>
            </select>
          </label>
        </section>
      </div>

      <FooterActionBar>
        <button
          type="button"
          className="wireframe-button wireframe-button-primary"
          onClick={() => {
            updateDraft(form);
            router.push("/flow/birth-step-2");
          }}
        >
          Далее
        </button>
      </FooterActionBar>
    </div>
  );
}
