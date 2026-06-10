export type DataSource = "demo" | "api";
export type AuthMode = "demo" | "backend";

const rawDataSource = process.env.NEXT_PUBLIC_DATA_SOURCE;
const dataSource: DataSource = rawDataSource === "api" ? "api" : "demo";

const rawAuthMode = process.env.NEXT_PUBLIC_AUTH_MODE;
const authMode: AuthMode = rawAuthMode === "backend" ? "backend" : "demo";

const rawCreatorDataSource = process.env.NEXT_PUBLIC_CREATOR_DATA_SOURCE;
const creatorDataSource: DataSource = rawCreatorDataSource === "api" ? "api" : "demo";

export const appEnv = {
  dataSource,
  creatorDataSource,
  authMode,
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || undefined,
  creatorPanelUrl: process.env.NEXT_PUBLIC_CREATOR_PANEL_URL?.trim() || undefined,
  audienceAppUrl: process.env.NEXT_PUBLIC_AUDIENCE_APP_URL?.trim() || undefined,
  telegramBotUsername: process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME?.trim() || undefined
};

export function isApiDataSource() {
  return appEnv.dataSource === "api";
}

export function isDemoDataSource() {
  return appEnv.dataSource === "demo";
}

export function isCreatorApiDataSource() {
  return appEnv.creatorDataSource === "api";
}

export function isCreatorDemoDataSource() {
  return appEnv.creatorDataSource === "demo";
}

export function isBackendAuthMode() {
  return appEnv.authMode === "backend";
}

export function isDemoAuthMode() {
  return appEnv.authMode === "demo";
}
