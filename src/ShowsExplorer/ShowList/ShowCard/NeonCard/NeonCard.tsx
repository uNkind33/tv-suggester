import type { Show } from '@shared/api'
import FavoriteStar from '@/ShowsExplorer/ShowList/ShowCard/FavoriteStar/FavoriteStar'
import styles from './NeonCard.module.css'
import { usePresenter } from './logic/usePresenter'

interface Props {
  show: Show
}

/** Вариант карточки для флага showCardDesign = neon. */
export default function NeonCard({ show }: Props) {
  const { posterUrl, initial, year, ratingLabel, chips } = usePresenter(show)

  return (
    <article className={styles.card}>
      <FavoriteStar show={show} />
      <div className={styles.frame}>
        {posterUrl ? (
          <img className={styles.poster} src={posterUrl} alt={show.name} loading="lazy" />
        ) : (
          <div className={styles.placeholder}>{initial}</div>
        )}
        {ratingLabel && <span className={styles.badge}>{ratingLabel}</span>}
      </div>
      <div className={styles.info}>
        <h3 className={styles.name}>{show.name}</h3>
        {year && <p className={styles.year}>{year}</p>}
        <ul className={styles.chips}>
          {chips.map((genre) => (
            <li key={genre}>{genre}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
