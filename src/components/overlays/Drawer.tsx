import type { ReactNode } from 'react'
import { Overlay } from './Overlay'

export function Drawer(props: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  footer?: ReactNode
}) {
  return <Overlay side="end" {...props} />
}
