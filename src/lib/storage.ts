/** Обёртка над localStorage. Хранилище может быть недоступно (приватный режим, запрет): тогда читаем `null`, пишем в никуда. */
export function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    // данные продержатся до перезагрузки страницы
  }
}

export function removeStorage(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch {
    // нечего чистить
  }
}
