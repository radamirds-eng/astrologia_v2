"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FooterActionBar, ScreenHeader } from "@/components/miniapp/Wireframe";
import { getDraft, updateDraft } from "@/features/miniapp/state";
import { getBrandName, getMiniAppCopy } from "@/features/miniapp/runtime";

export default function BirthStepTwoPage() {
  const router = useRouter();
  const [form, setForm] = useState(() => getDraft());
  const copy = getMiniAppCopy();

  return (
    <div className="wireframe-page">
      <ScreenHeader title={getBrandName()} backHref="/flow/birth-step-1" balanceLabel="₽ 0" />
      <div className="wireframe-content">
        <div className="wireframe-progress">
          <div className="wireframe-row-between">
            <span>Шаг 2 из 3</span>
            <span>Данные рождения</span>
          </div>
          <div className="wireframe-progress-bar">
            <span style={{ width: "66%" }} />
          </div>
        </div>

        <section className="wireframe-form-section">
          <h1 className="wireframe-page-title">Введите данные о рождении</h1>

          <label className="wireframe-field">
            <span>Дата рождения</span>
            <input value={form.birth_date} onChange={(event) => setForm({ ...form, birth_date: event.target.value })} />
          </label>

          <label className="wireframe-field">
            <span>Время рождения</span>
            <input required value={form.birth_time} onChange={(event) => setForm({ ...form, birth_time: event.target.value })} />
            <small>{copy.flow.birthHint}</small>
          </label>

          <label className="wireframe-field">
            <span>Город рождения</span>
            <input value={form.birth_city} onChange={(event) => setForm({ ...form, birth_city: event.target.value })} />
          </label>
        </section>
      </div>

      <FooterActionBar>
        <button
          type="button"
          className="wireframe-button wireframe-button-primary"
          onClick={() => {
            updateDraft(form);
            router.push(form.product_type === "main_product" ? "/flow/questionnaire" : "/flow/confirmation");
          }}
        >
          Далее
        </button>
      </FooterActionBar>
    </div>
  );
}
