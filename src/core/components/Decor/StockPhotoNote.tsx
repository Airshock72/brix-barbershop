import { business } from 'src/data/business.ts'
import useLocale from 'src/hooks/useLocale.ts'

interface StockPhotoNoteProps {
  className?: string
}

/** Stock photos must never pass for the real shop. Disappears when business.usesStockPhotos is false. */
const StockPhotoNote = ({ className = '' }: StockPhotoNoteProps) => {
  const { t } = useLocale()

  if (!business.usesStockPhotos) return null

  return <p className={`text-caption ${className}`}>{t.gallery.stockNote}</p>
}

export default StockPhotoNote
