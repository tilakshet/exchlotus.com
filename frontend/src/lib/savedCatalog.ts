/**
 * Keeps the last public catalog response in the browser, so a returning
 * visitor sees games at once while the fresh list loads behind it. Only for
 * public catalog data, never anything tied to a player.
 */
const PREFIX = "exchlotus:catalog:"

export function readSaved<T>(key: string): T | undefined {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? (JSON.parse(raw) as T) : undefined
  } catch {
    return undefined
  }
}

export function save<T>(key: string, data: T): T {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(data))
  } catch {
    /* storage full or blocked: the site just loads from the network */
  }
  return data
}
