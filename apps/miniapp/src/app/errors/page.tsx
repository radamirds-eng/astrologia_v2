"use client";

import { BrandHeader, PageBlock } from "@/components/miniapp/Wireframe";

const errorCards = [
  {
    title: "Город не найден",
    body: "Пожалуйста, проверьте написание или выберите ближайший крупный город.",
    action: "Выбрать на карте"
  },
  {
    title: "Некорректная дата/время",
    body: "Пожалуйста, введите данные в формате ДД.ММ.ГГГГ.",
    action: "ОК"
  },
  {
    title: "Ошибка оплаты",
    body: "Пожалуйста, проверьте баланс или попробуйте другой способ.",
    action: "Повторить"
  },
  {
    title: "Ошибка генерации",
    body: "Не удалось рассчитать карту. Попробуйте еще раз.",
    action: "Перезапустить"
  },
  {
    title: "PDF готовится",
    body: "Файл еще собирается. Обновите экран через несколько секунд.",
    action: "Обновить"
  },
  {
    title: "Нет соединения",
    body: "Проверьте интернет и попробуйте еще раз.",
    action: "Повторить"
  }
];

export default function ErrorStatesPage() {
  return (
    <div className="wireframe-page">
      <BrandHeader />
      <div className="wireframe-content">
        <div className="wireframe-stack">
          {errorCards.map((item) => (
            <PageBlock key={item.title} title={item.title} subtitle={item.body}>
              <button type="button" className="wireframe-button wireframe-button-secondary">
                {item.action}
              </button>
            </PageBlock>
          ))}
        </div>
      </div>
    </div>
  );
}
