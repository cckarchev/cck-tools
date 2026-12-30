import type { LabelHTMLAttributes } from 'react'

type Props = LabelHTMLAttributes<HTMLLabelElement> & { htmlFor: string }

export const FormLabel = ({ className = '', htmlFor, children, ...rest }: Props) => (
  <label className={`cck-label ${className}`.trim()} htmlFor={htmlFor} {...rest}>
    {children}
  </label>
)
