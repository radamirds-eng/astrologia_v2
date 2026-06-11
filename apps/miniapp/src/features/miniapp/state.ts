"use client";

import { createId, readJson, writeJson } from "@/lib/storage";
import type { BalanceTransaction, MiniAppReport, ProductType, ReportFormDraft } from "./types";
import { getDefaultDraft, getProductById, getReportSeed, getTransactionSeed } from "./runtime";

export type CheckoutContext = {
  orderId: string;
  paymentId: string;
  paymentUrl: string;
  productType: ProductType;
};

const draftKey = "astroguide-miniapp.draft";
const checkoutKey = "astroguide-miniapp.checkout";
const reportsKey = "astroguide-miniapp.reports";
const balanceKey = "astroguide-miniapp.balance";
const transactionsKey = "astroguide-miniapp.transactions";

export function getDraft() {
  return readJson<ReportFormDraft>(draftKey, getDefaultDraft());
}

export function updateDraft(partial: Partial<ReportFormDraft>) {
  const nextDraft = { ...getDraft(), ...partial };
  writeJson(draftKey, nextDraft);
  return nextDraft;
}

export function setSelectedProduct(productType: ProductType) {
  clearCheckoutContext();
  return updateDraft({ product_type: productType });
}

export function getCheckoutContext(): CheckoutContext | null {
  return readJson<CheckoutContext | null>(checkoutKey, null);
}

export function saveCheckoutContext(context: CheckoutContext) {
  writeJson(checkoutKey, context);
}

export function clearCheckoutContext() {
  writeJson(checkoutKey, null);
}

export function getReports() {
  return readJson<MiniAppReport[]>(reportsKey, getReportSeed());
}

export function saveReports(reports: MiniAppReport[]) {
  writeJson(reportsKey, reports);
}

export function getBalanceAmount() {
  return readJson<number>(balanceKey, 0);
}

export function saveBalanceAmount(amount: number) {
  writeJson(balanceKey, amount);
}

export function getTransactions() {
  return readJson<BalanceTransaction[]>(transactionsKey, getTransactionSeed());
}

export function saveTransactions(transactions: BalanceTransaction[]) {
  writeJson(transactionsKey, transactions);
}

export function createGeneratedReport() {
  const draft = getDraft();
  const product = getProductById(draft.product_type);
  const nextReport: MiniAppReport = {
    id: createId("report"),
    productType: product.id,
    title: product.title,
    createdAtLabel: "сегодня",
    status: "Готово",
    birthSummary: {
      name: draft.name,
      birthDate: draft.birth_date,
      birthTime: draft.birth_time,
      birthCity: draft.birth_city
    },
    keyInsight: product.resultSections[0]?.body ?? "",
    sections: product.resultSections,
    pdfReady: true
  };

  const reports = [nextReport, ...getReports()];
  saveReports(reports);
  return nextReport;
}
