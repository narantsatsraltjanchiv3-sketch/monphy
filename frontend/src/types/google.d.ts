// Minimal types for Google Identity Services (https://accounts.google.com/gsi/client)
export {}

declare global {
  interface GoogleCredentialResponse {
    credential: string
    select_by?: string
  }

  interface GoogleIdConfig {
    client_id: string
    callback: (response: GoogleCredentialResponse) => void
    auto_select?: boolean
    cancel_on_tap_outside?: boolean
    ux_mode?: 'popup' | 'redirect'
    use_fedcm_for_prompt?: boolean
    use_fedcm_for_button?: boolean
  }

  interface GoogleButtonConfig {
    type?: 'standard' | 'icon'
    theme?: 'outline' | 'filled_blue' | 'filled_black'
    size?: 'large' | 'medium' | 'small'
    text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin'
    shape?: 'rectangular' | 'pill' | 'circle' | 'square'
    logo_alignment?: 'left' | 'center'
    width?: number
    locale?: string
  }

  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: GoogleIdConfig) => void
          renderButton: (parent: HTMLElement, options: GoogleButtonConfig) => void
          disableAutoSelect: () => void
          revoke: (hint: string, done?: () => void) => void
          cancel: () => void
          prompt: (listener?: (notification: unknown) => void) => void
        }
      }
    }
  }
}
