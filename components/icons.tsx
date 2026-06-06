import type { TextType } from "@/lib/types"

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M12 22V14M12 14H9V11H12V9C12 6.5 13.5 5 16 5H19V8H17C16 8 16 8.5 16 9V11H19L18.5 14H16V22" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="4" />
      <path d="M7 10V17" strokeLinecap="round" />
      <path d="M7 7.01V7" strokeLinecap="round" />
      <path d="M12 17V12M12 12C12 10 15 10 15 12V17" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="4" width="20" height="16" rx="3" />
      <path d="M2 7L12 13L22 7" strokeLinejoin="round" />
    </svg>
  )
}

function MarketingIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.5">
      <path d="M21 11.5C21 16.5 17 20.5 12 20.5C7 20.5 3 16.5 3 11.5C3 6.5 7 2.5 12 2.5C17 2.5 21 6.5 21 11.5Z" />
      <path d="M9 11.5L11 13.5L15 9.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 20.5L20 22.5" strokeLinecap="round" />
    </svg>
  )
}

const iconMap: Record<TextType, React.ComponentType> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
  email: EmailIcon,
  marketing: MarketingIcon,
}

export function TypeIcon({ type }: { type: TextType }) {
  const Icon = iconMap[type]
  return <Icon />
}
