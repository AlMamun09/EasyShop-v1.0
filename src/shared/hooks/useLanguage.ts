import { useTranslation } from 'react-i18next'

export function useLanguage() {
  const { i18n } = useTranslation()
  const language = i18n.language

  const setLanguage = (lang: 'bn' | 'en') => {
    i18n.changeLanguage(lang)
  }

  const toggleLanguage = () => {
    setLanguage(language === 'bn' ? 'en' : 'bn')
  }

  return {
    language,
    isBengali: language === 'bn',
    isEnglish: language === 'en',
    setLanguage,
    toggleLanguage,
  }
}
