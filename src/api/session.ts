import { readStorage, removeStorage, writeStorage } from '@/lib/storage'

const TOKEN_KEY = 'tv-token'

/** Токен входа: владелец один — api/. Хранится в памяти и в localStorage (через lib/storage), чтобы пережить перезагрузку. */
let token = readStorage(TOKEN_KEY)

export const getToken = (): string | null => token

export function setToken(value: string): void {
  token = value
  writeStorage(TOKEN_KEY, value)
}

export function clearToken(): void {
  token = null
  removeStorage(TOKEN_KEY)
}
