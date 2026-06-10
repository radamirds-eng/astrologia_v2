"use client";

import { useState } from "react";
import { FooterActionBar, PageBlock, ScreenHeader } from "@/components/miniapp/Wireframe";
import { balancePresets } from "@/features/miniapp/content";
import { getBalanceAmount, getTransactions, saveBalanceAmount } from "@/features/miniapp/state";

export default function BalancePage() {
  const [selectedAmount, setSelectedAmount] = useState<number>(500);
  const [customAmount, setCustomAmount] = useState("");
  const transactions = getTransactions();
  const currentBalance = getBalanceAmount();

  const resolvedAmount = customAmount ? Number(customAmount) || 0 : selectedAmount;

  return (
    <div className="wireframe-page">
      <ScreenHeader title="Баланс" backHref="/profile" balanceLabel="₽ 0" centered />
      <div className="wireframe-content">
        <section className="wireframe-balance-hero">
          <span>Текущий баланс</span>
          <strong>₽ {currentBalance.toFixed(2)}</strong>
        </section>

        <PageBlock title="Сумма пополнения">
          <div className="wireframe-amount-grid">
            {balancePresets.map((amount) => (
              <button
                key={amount}
                type="button"
                className={selectedAmount === amount && !customAmount ? "wireframe-amount active" : "wireframe-amount"}
                onClick={() => {
                  setSelectedAmount(amount);
                  setCustomAmount("");
                }}
              >
                ₽ {amount}
              </button>
            ))}
            <input
              className="wireframe-input"
              placeholder="₽ Другая"
              value={customAmount}
              onChange={(event) => setCustomAmount(event.target.value)}
            />
          </div>
        </PageBlock>

        <PageBlock title="Способ оплаты">
          <div className="wireframe-payment-list">
            <label className="wireframe-payment-item active"><span>Банковская карта</span><small>Без комиссии</small></label>
            <label className="wireframe-payment-item"><span>Криптовалюта</span><small>USDT, TON, BTC</small></label>
            <label className="wireframe-payment-item"><span>Другой способ оплаты</span><small>Альтернативные методы</small></label>
          </div>
        </PageBlock>

        <PageBlock title="История транзакций">
          <div className="wireframe-transaction-list">
            {transactions.map((item) => (
              <div key={item.id} className="wireframe-transaction-item">
                <div>
                  <div className="wireframe-card-title">{item.title}</div>
                  <div className="wireframe-card-subtitle">{item.subtitle}</div>
                </div>
                <strong>{item.amountLabel}</strong>
              </div>
            ))}
          </div>
        </PageBlock>
      </div>

      <FooterActionBar>
        <button
          type="button"
          className="wireframe-button wireframe-button-primary"
          onClick={() => saveBalanceAmount(currentBalance + resolvedAmount)}
        >
          Пополнить на ₽ {resolvedAmount || 0}
        </button>
      </FooterActionBar>
    </div>
  );
}
