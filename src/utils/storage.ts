import type { PantryItem, UserProfile, WeeklyMenuItem } from "@/types";

const PROFILE_KEY = "nutrisnap-profile";
const PANTRY_KEY = "nutrisnap-pantry";
const WEEKLY_MENU_KEY = "nutrisnap-weekly-menu";
const PURCHASED_ITEMS_KEY = "nutrisnap-purchased-shopping-items";

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readStorage<T>(key: string, fallback: T): T {
  if (!canUseStorage()) {
    return fallback;
  }

  const rawValue = window.localStorage.getItem(key);

  if (!rawValue) {
    return fallback;
  }

  try {
    return JSON.parse(rawValue) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T) {
  if (canUseStorage()) {
    window.localStorage.setItem(key, JSON.stringify(value));
  }
}

export function getProfile(): UserProfile | null {
  return readStorage<UserProfile | null>(PROFILE_KEY, null);
}

export function saveProfile(profile: UserProfile) {
  writeStorage(PROFILE_KEY, profile);
}

export function getPantry(): PantryItem[] {
  return readStorage<PantryItem[]>(PANTRY_KEY, []);
}

export function savePantry(pantry: PantryItem[]) {
  writeStorage(PANTRY_KEY, pantry);
}

export function getWeeklyMenu(): WeeklyMenuItem[] {
  return readStorage<WeeklyMenuItem[]>(WEEKLY_MENU_KEY, []);
}

export function saveWeeklyMenu(menu: WeeklyMenuItem[]) {
  writeStorage(WEEKLY_MENU_KEY, menu);
}

export function getPurchasedShoppingItemIds(): string[] {
  return readStorage<string[]>(PURCHASED_ITEMS_KEY, []);
}

export function savePurchasedShoppingItemIds(itemIds: string[]) {
  writeStorage(PURCHASED_ITEMS_KEY, itemIds);
}
