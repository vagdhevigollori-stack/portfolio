export default function ThemeToggle({ theme, labels, onToggle }) {
  const isDark = theme === 'dark'
  const label = isDark ? labels.switchToLight : labels.switchToDark

  return (
    <button
      aria-label={label}
      className="theme-toggle"
      onClick={onToggle}
      title={label}
      type="button"
    >
      {isDark ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
          <path d="M20.1 15.3A8.6 8.6 0 0 1 8.7 3.9 8.7 8.7 0 1 0 20.1 15.3Z" />
        </svg>
      )}
    </button>
  )
}
