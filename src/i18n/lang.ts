import { createContext, useContext } from 'react'

export type Lang = 'fr' | 'en'
export interface LangCtx {
  lang: Lang
  setLang: (l: Lang) => void
}

export const Ctx = createContext<LangCtx>({ lang: 'fr', setLang: () => {} })

export function useLang() {
  return useContext(Ctx)
}

// Helper: pick string based on current lang
export function t(fr: string, en: string, lang: Lang) {
  return lang === 'fr' ? fr : en
}
