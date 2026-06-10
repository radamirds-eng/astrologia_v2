"use client";

import { useState } from "react";
import { FooterActionBar, PageBlock, ScreenHeader } from "@/components/miniapp/Wireframe";
import { getBalanceAmount, getTransactions, saveBalanceAmount } from "@/features/miniapp/state";
import {
  getBalancePresets,
  getMiniAppCopy,
  getPaymentMethods,
  getPaymentsEnabled,
  getProviderNote
} from "@/features/miniapp/runtime";

export default function BalancePage() {
  const [selectedAmount, setSelectedAmount] = useState<number>(500);
  const [customAmount, setCustomAmount] = useState("");
  const transactions = getTransactions();
  const currentBalance = getBalanceAmount();
  const balancePresets = getBalancePresets();
  const paymentMethods = getPaymentMethods();
  const copy = getMiniAppCopy();
  const paymentsEnabled = getPaymentsEnabled();

  const resolvedAmount = customAmount ? Number(customAmount) || 0 : selectedAmount;

  return (
    <div className="wireframe-page">
      <ScreenHeader title={copy.balance.pageTitle} backHref="/profile" balanceLabel="₽ 0" centered />
      <div className="wireframe-content">
        <section className="wireframe-balance-hero">
          <span>{copy.profile.balanceTitle}</span>
          <strong>₽ {Math.round(currentBalance)}</strong>
        </section>

        {!paymentsEnabled ? (
          <PageBlock title={copy.balance.topUpTitle} subtitle={getProviderNote()} />
        ) : (
          <PageBlock title={copy.balance.topUpTitle}>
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
        )}

        <PageBlock title={copy.balance.paymentTitle}>
          <div className="wireframe-payment-list">
            {paymentMethods.map((method, index) => (
              <label key={method.id} className={index === 0 ? "wireframe-payment-item active" : "wireframe-payment-item"}>
                <span>{method.title}</span>
                <small>{method.description}</small>
              </label>
            ))}
          </div>
          {paymentsEnabled ? <p className="wireframe-card-subtitle">{getProviderNote()}</p> : null}
        </PageBlock>

        <PageBlock title={copy.balance.historyTitle} subtitle={copy.balance.demoHistoryNote}>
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
          disabled={!paymentsEnabled}
          onClick={() => {
            if (paymentsEnabled) {
              saveBalanceAmount(currentBalance + resolvedAmount);
            }
          }}
        >
          {paymentsEnabled ? `Пополнить на ₽ ${resolvedAmount || 0}` : copy.balance.topUpDisabledLabel}
        </button>
      </FooterActionBar>
    </div>
  );
}
