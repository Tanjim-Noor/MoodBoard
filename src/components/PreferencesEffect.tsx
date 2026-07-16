import { useEffect } from "react";
import { usePreferences } from "../lib/preferences";

export function PreferencesEffect() {
  const { textScale, reduceMotion } = usePreferences();

  useEffect(() => {
    document.documentElement.dataset.textScale = textScale;
    document.documentElement.dataset.reduceMotion = String(reduceMotion);
  }, [reduceMotion, textScale]);

  return null;
}
