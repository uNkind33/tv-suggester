/** Случайный id. `randomUUID` есть только в защищённом контексте (https, localhost), поэтому запасной вариант. */
export const createId = (): string =>
  crypto.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
