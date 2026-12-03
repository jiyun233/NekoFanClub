export const accents = [
  { id: 'mist', label: '雾蓝' },
  { id: 'indigo', label: '群青' },
  { id: 'violet', label: '黛紫' },
  { id: 'rose', label: '玫红' },
  { id: 'clay', label: '陶橙' },
  { id: 'amber', label: '琥珀' },
  { id: 'moss', label: '苔绿' },
  { id: 'teal', label: '湖青' },
] as const

export const defaultAccent = accents[0].id
export const accentStorageKey = 'neko-site-accent'

export function normalizeAccent(value?: string | null) {
  return accents.find(({ id }) => id === value)?.id ?? defaultAccent
}

export const accentInitScript = `(()=>{try{const a=localStorage.getItem(${JSON.stringify(accentStorageKey)});if(${JSON.stringify(accents.map(({ id }) => id))}.includes(a))document.documentElement.dataset.accent=a}catch{}})()`
