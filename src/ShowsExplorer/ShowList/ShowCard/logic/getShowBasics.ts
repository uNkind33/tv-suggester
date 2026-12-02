import type { Show } from '@shared/api'

/** Что одинаково показывают все варианты карточки: адрес постера, буква-заглушка, год. */
export const getShowBasics = (show: Show) => ({
  posterUrl: show.image?.original ?? null,
  initial: show.name[0],
  year: show.premiered?.slice(0, 4) ?? null,
})
