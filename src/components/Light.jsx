const LIGHT_STYLES = {
  red: {
    active: 'bg-red-500 shadow-[0_0_25px_rgba(239,68,68,0.7)]',
    inactive: 'bg-red-950/40',
    label: 'Червоний',
  },
  yellow: {
    active: 'bg-yellow-400 shadow-[0_0_25px_rgba(250,204,21,0.7)]',
    inactive: 'bg-yellow-950/40',
    label: 'Жовтий',
  },
  green: {
    active: 'bg-green-500 shadow-[0_0_25px_rgba(34,197,94,0.7)]',
    inactive: 'bg-green-950/40',
    label: 'Зелений',
  },
}

function Light({ color, isActive, onSelect, disabled = false }) {
  const styles = LIGHT_STYLES[color] || LIGHT_STYLES.red

  return (
    <button
      type="button"
      onClick={() => onSelect(color)}
      disabled={disabled}
      className={`size-16 rounded-full border-2 border-black/30 transition-all duration-300 cursor-pointer ${
        isActive ? `${styles.active} scale-105` : styles.inactive
      } disabled:cursor-not-allowed`}
      aria-label={`${styles.label} ${isActive ? '(активний)' : ''}`}
    />
  )
}

export default Light