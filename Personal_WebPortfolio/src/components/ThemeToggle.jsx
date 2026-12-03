import Icon from './Icon.jsx'

const OPTIONS = [
  { value: 'light', icon: 'sun', label: 'Light theme' },
  { value: 'dark', icon: 'moon', label: 'Dark theme' },
  { value: 'system', icon: 'monitor', label: 'System theme' },
]

export default function ThemeToggle({ theme, onChange }) {
  return (
    <div className="theme-toggle" role="group" aria-label="Theme">
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-label={o.label}
          title={o.label}
          aria-pressed={theme === o.value}
          onClick={(e) => onChange(o.value, e)}
        >
          <Icon name={o.icon} size={15} />
        </button>
      ))}
    </div>
  )
}
