import type { TelegramLaunchContext, TelegramUserShell } from "@/config/types";

type TelegramWebAppUser = {
  id?: number;
  username?: string;
  first_name?: string;
  last_name?: string;
  language_code?: string;
};

type TelegramWebApp = {
  initData?: string;
  initDataUnsafe?: {
    start_param?: string;
    user?: TelegramWebAppUser;
  };
  ready?: () => void;
  expand?: () => void;
};

type TelegramWindow = Window & {
  Telegram?: {
    WebApp?: TelegramWebApp;
  };
};

function getWebApp(): TelegramWebApp | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  return (window as TelegramWindow).Telegram?.WebApp;
}

export function isTelegramWebApp() {
  return Boolean(getWebApp());
}

export function getTelegramStartParam() {
  return getWebApp()?.initDataUnsafe?.start_param;
}

export function getTelegramUserShell(): TelegramUserShell | undefined {
  const user = getWebApp()?.initDataUnsafe?.user;

  if (!user) {
    return undefined;
  }

  return {
    id: user.id,
    username: user.username,
    firstName: user.first_name,
    lastName: user.last_name,
    languageCode: user.language_code
  };
}

export function getTelegramLaunchContext(): TelegramLaunchContext {
  const webApp = getWebApp();
  const isTelegram = Boolean(webApp);

  return {
    source: isTelegram ? "telegram" : typeof window === "undefined" ? "unknown" : "web",
    isTelegram,
    startParam: getTelegramStartParam(),
    user: getTelegramUserShell(),
    hasRawInitData: Boolean(webApp?.initData)
  };
}

export function maybeReadyTelegramWebApp() {
  try {
    getWebApp()?.ready?.();
  } catch {
    // Telegram is optional in the prototype shell.
  }
}

export function maybeExpandTelegramWebApp() {
  try {
    getWebApp()?.expand?.();
  } catch {
    // Telegram is optional in the prototype shell.
  }
}
