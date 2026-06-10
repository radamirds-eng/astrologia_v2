"use client";

import { createId, readJson, writeJson } from "@/lib/storage";
import { defaultDraft, reportSeed, transactionSeed } from "./content";
import type { BalanceTransaction, MiniAppReport, ProductType, ReportFormDraft } from "./types";
import { getProductById } from "./content";

const draftKey = "astroguide-miniapp.draft";
const reportsKey = "astroguide-miniapp.reports";
const balanceKey = "astroguide-miniapp.balance";
const transactionsKey = "astroguide-miniapp.transactions";

export function getDraft() {
  return readJson<ReportFormDraft>(draftKey, defaultDraft);
}

export function updateDraft(partial: Partial<ReportFormDraft>) {
  const nextDraft = { ...getDraft(), ...partial };
  writeJson(draftKey, nextDraft);
  return nextDraft;
}

export function setSelectedProduct(productType: ProductType) {
  return updateDraft({ product_type: productType });
}

export function getReports() {
  return readJson<MiniAppReport[]>(reportsKey, reportSeed);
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
  return readJson<BalanceTransaction[]>(transactionsKey, transactionSeed);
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
