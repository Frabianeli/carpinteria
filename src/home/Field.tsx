import { type LucideProps } from 'lucide-react'
import type { ChangeEvent, ComponentType, ReactNode } from 'react'


type Props = {
    label: string
    icon: ComponentType<LucideProps>
    type?: string
    value: string
    onChange: (event: ChangeEvent<HTMLInputElement>) => void
    placeholder: string
    error?: string
    right?: ReactNode
    autoComplete: string
}

export const Field = ({ label, icon: Icon, type = 'text', value, onChange, placeholder, error, right, autoComplete }: Props) => {
  return (
    <div className="field-wrap">
      <label className="field-label" htmlFor={label}>{label}</label>
      <div className={`input-shell ${error ? 'input-error' : ''}`}>
        {Icon && <Icon size={17} className="field-icon" aria-hidden="true" />}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          id={label}
        />
        {right}
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}
