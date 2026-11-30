export type VisualErrorKind = 'no-svg' | 'no-html' | 'too-big' | 'invalid'

export class VisualError extends Error {
  readonly kind: VisualErrorKind
  constructor(kind: VisualErrorKind, message = kind) {
    super(message)
    this.name = 'VisualError'
    this.kind = kind
  }
}
