export type TypographyProps = {
  variant: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
  children: React.ReactNode
  bold?: boolean
  overflow?: boolean
  muted?: boolean
  className?: string
}
