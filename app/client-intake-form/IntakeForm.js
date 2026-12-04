'use client'

import { useState, useRef, useEffect } from 'react'
import MorphButton from '@/components/MorphButton'

// ── Constants ─────────────────────────────────────────────────────────────────

const US_STATES = [
  'Alabama','Alaska','Arizona','Arkansas','California','Colorado',
  'Connecticut','Delaware','Florida','Georgia','Hawaii','Idaho',
  'Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana',
  'Maine','Maryland','Massachusetts','Michigan','Minnesota',
  'Mississippi','Missouri','Montana','Nebraska','Nevada',
  'New Hampshire','New Jersey','New Mexico','New York',
  'North Carolina','North Dakota','Ohio','Oklahoma','Oregon',
  'Pennsylvania','Rhode Island','South Carolina','South Dakota',
  'Tennessee','Texas','Utah','Vermont','Virginia','Washington',
  'West Virginia','Wisconsin','Wyoming',
]

const ROOTS_SERVICES = [
  { id: 'txn-categorization', label: 'Transaction categorization & account reconciliation' },
  { id: 'sales-tax-filing',   label: 'Sales tax filing' },
  { id: 'payroll-support',    label: 'Payroll support' },
  { id: '1099-prep',          label: '1099 prep and filing' },
]

const CANOPY_SERVICES = [
  { id: 'fpa',                 label: 'Financial planning & analysis' },
  { id: 'cash-flow',           label: 'Cash flow analysis' },
  { id: 'budgeting',           label: 'Budgeting & forecasting' },
  { id: 'project-profitability', label: 'Project & product profitability' },
  { id: 'coaching',            label: 'Finance & accounting coaching' },
]

const BUILD_SERVICES = [
  { id: 'software-implementation', label: 'Software discovery, selection & implementation' },
  { id: 'workflow-design',         label: 'Workflow & process design' },
  { id: 'business-launch',         label: 'Business launch support' },
  { id: 'procurement',             label: 'Procurement and order tracking' },
]

const FOUNDATION_IDS = ROOTS_SERVICES.map((s) => s.id)
const ADVISORY_IDS   = CANOPY_SERVICES.map((s) => s.id)
const OPS_IDS        = BUILD_SERVICES.map((s) => s.id)

const LAUNCH_ITEMS = [
  'Getting an EIN',
  'Filing LLC paperwork',
  'Sales tax resale certificate',
  'Business bank account setup',
  'Creating a client contract',
  'Invoice & PO templates',
  'Estimate & proposal templates',
  'Accounting software setup',
  'Payroll setup',
  'Business insurance guidance',
]

const SOCIAL_PLATFORMS = ['Instagram','Facebook','LinkedIn','TikTok','Pinterest','X (Twitter)','YouTube']
const PLATFORM_PLACEHOLDERS = {
  Instagram: 'yourinstagramhandle',
  Facebook: 'yourpagename',
  LinkedIn: 'yourprofile',
  TikTok: 'yourtiktokhandle',
  Pinterest: 'yourpinteresthandle',
  'X (Twitter)': 'yourtwitterhandle',
  YouTube: 'Channel name or URL',
}

const PLATFORM_PREFIXES = {
  Instagram: '@',
  Facebook: '@',
  LinkedIn: 'in/',
  TikTok: '@',
  Pinterest: '@',
  'X (Twitter)': '@',
  YouTube: '',
}

// ── Templates for repeatable blocks ──────────────────────────────────────────

const CONTACT_T    = { name: '', role: '', email: '', phone: '' }
const BANK_T       = { institution: '', nickname: '', accountNumber: '', loginEmail: '', password: '' }
const CC_T         = { institution: '', nickname: '', lastFour: '', loginEmail: '', password: '' }
const SALES_TAX_T  = { state: '', taxId: '', frequency: '', portalWebsite: '', username: '', password: '' }
const SOFTWARE_T   = { name: '', loginUrl: '', username: '', password: '', purpose: '' }

// ── Shared styles ─────────────────────────────────────────────────────────────

/* Accounting platforms we see most. Any other goes through "Other", and every platform
   gets the same access card, so the form never assumes QuickBooks. */
const ACCOUNTING_SOFTWARE = [
  'QuickBooks Online', 'Studio Designer', 'Design Manager', 'Xero', 'Spreadsheets',
  'None, starting from scratch', 'Other',
]
const NO_LOGIN_SOFTWARE = ['', 'Spreadsheets', 'None, starting from scratch']
/* These sign in with a username (or an email), and clients share their own login with us,
   so their access card skips the invite helper and just asks for the login. */
const USERNAME_LOGIN_SOFTWARE = ['Studio Designer', 'Design Manager']

/* books@ is a shared group inbox with no login, so it is only for folder sharing.
   Software invites (accountant or user access) go to a person who can sign in. */
const BOOKS_EMAIL = 'books@canopycreativeco.com'
const ACCESS_EMAIL = 'dave@canopycreativeco.com'

/* Intuit's "invite your accountant" steps, with our address filled in. */
/* The Settings gear, drawn inline so it matches the QuickBooks menu without an emoji. */
function GearIcon() {
  return (
    <svg
      role="img"
      aria-label="the gear icon"
      width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      className="inline-block align-[-2px] text-brown"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  )
}

const QBO_INVITE_STEPS = [
  'Sign in to your QuickBooks Online account.',
  <>Go to Settings <GearIcon />, then select Manage users.</>,
  'Select the Accountants or Accounting Firms tab.',
  'Select Invite firm.',
  'Enter the email address below.',
  'Select Save.',
  'Enter the one-time code texted to your phone.',
]

const inp  = 'w-full border border-[#D1C4B8] rounded-lg px-3 py-2.5 text-[14px] text-brown bg-white outline-none focus:border-orange transition-colors placeholder:text-[#C4A98A]'
const sel  = `${inp} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%239A7A62' d='M6 8L0 0h12z'/%3E%3C/svg%3E")] bg-no-repeat bg-[right_12px_center]`
const ta   = `${inp} resize-none`

function formatEIN(value) {
  const d = (value || '').replace(/\D/g, '').slice(0, 9)
  return d.length <= 2 ? d : `${d.slice(0, 2)}-${d.slice(2)}`
}

function formatPhone(digits) {
  const d = (digits || '').replace(/\D/g, '').slice(0, 10)
  if (d.length <= 3) return d
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}

// ── Helper components ─────────────────────────────────────────────────────────

function Lbl({ children, opt, req }) {
  return (
    <label className="block text-[13px] font-medium text-brown mb-1">
      {children}
      {req && <span className="text-red-500 ml-0.5">*</span>}
      {opt && <span className="text-muted font-normal ml-1">(optional)</span>}
    </label>
  )
}

const READ_ONLY_TIP =
  "Most banks and financial institutions let you create a read-only sub-account under your primary login. It's a safer way to provide access for pulling account statements and reviewing transactions, as needed. If your institution offers read-only sub-accounts, please include those credentials on this form."

// Label with a circled-i that reveals a note on hover, tap, or keyboard focus.
// Used on the Login / username field in all three Bank Access blocks.
function LblWithTip({ children, tip, tipLabel }) {
  const [hover, setHover]   = useState(false)
  const [pinned, setPinned] = useState(false)
  const [place, setPlace]   = useState('bottom')
  const wrapRef = useRef(null)
  const open = hover || pinned

  // A tap outside dismisses a pinned tip. Hover-only tips need no listener.
  useEffect(() => {
    if (!pinned) return
    function onDown(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setPinned(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [pinned])

  // Flip above the label when there is not enough room below it. Measured as the
  // tip opens rather than in an effect, so there is no second render to settle.
  function measure() {
    const r = wrapRef.current?.getBoundingClientRect()
    if (r) setPlace(window.innerHeight - r.bottom < 200 ? 'top' : 'bottom')
  }

  return (
    <div ref={wrapRef} className="relative flex items-center gap-1.5 mb-1">
      <label className="block text-[13px] font-medium text-brown">{children}</label>
      <button
        type="button"
        aria-label={tipLabel}
        aria-expanded={open}
        onClick={() => { measure(); setPinned((v) => !v) }}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') { measure(); setHover(true) } }}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') setHover(false) }}
        onFocus={() => { measure(); setHover(true) }}
        onBlur={() => setHover(false)}
        className={`shrink-0 leading-none transition-colors focus:outline-none ${
          open ? 'text-brown' : 'text-orange'
        }`}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="8" cy="4.9" r="0.95" fill="currentColor" />
          <path d="M8 7.2v4.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <div
          role="tooltip"
          className={`absolute left-0 z-20 w-[280px] max-w-full bg-[#FFF8F3] border border-orange/25 rounded-lg px-3 py-2.5 text-[13px] text-brown/80 leading-[1.65] shadow-sm ${
            place === 'top' ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
          }`}
        >
          {tip}
        </div>
      )}
    </div>
  )
}

function LoginLbl({ children }) {
  return (
    <LblWithTip tip={READ_ONLY_TIP} tipLabel="Why read-only access">
      {children}
    </LblWithTip>
  )
}

/* The books@ address as a tap-to-copy chip. The label crossfades to "Copied" with the
   same soft blur as the rest of the site. */
function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(email).then(() => {
          setCopied(true)
          setTimeout(() => setCopied(false), 1600)
        })
      }}
      data-state={copied ? 'done' : 'idle'}
      className="morph inline-flex items-center gap-1.5 align-baseline font-semibold text-orange underline decoration-orange/40 underline-offset-[3px] hover:decoration-orange"
      title="Copy email address"
    >
      <span className="morph-labels">
        <span className="morph-idle">{email}</span>
        <span className="morph-done text-center" aria-hidden={!copied}>Copied</span>
      </span>
    </button>
  )
}

/* "Systems that feed your books" means third-party tools only. Studio Designer is left
   out of the examples on purpose: for many firms it is the accounting software itself. */
const THIRD_PARTY_HINT =
  'Only tools separate from the accounting software you named above, such as project and design platforms (DesignFiles, Materio, Houzz Pro), payment processors (Stripe, Square) or bill pay tools. Some may already sync with your accounting software and some may not, and we may need to look at the source either way. A login for each is all we need.'

/* Where to share folders from, for the "Sharing files" card. */
const SHARE_STEPS = [
  { where: 'Google Drive', how: 'Right-click the folder, choose Share, and add the address.' },
  { where: 'Microsoft OneDrive or SharePoint', how: 'Select the folder, choose Share, and add the address.' },
  { where: 'Apple iCloud Drive', how: 'Control-click the folder, choose Share, then Collaborate, and add the address.' },
  { where: 'Dropbox', how: 'Hover the folder, choose Share, and add the address.' },
]

function Hint({ children }) {
  return <p className="text-[12px] text-muted italic mt-0.5 mb-1.5">{children}</p>
}

function FieldErr({ msg }) {
  return msg ? <p className="text-[12px] text-red-600 mt-1">{msg}</p> : null
}

function Divider() {
  return <div className="border-t border-[#E8DDD4] my-5" />
}

function NotePill({ children }) {
  return (
    <div className="bg-[#FFF8F3] border border-orange/25 rounded-lg px-4 py-3 text-[13px] text-brown/80 leading-[1.65]">
      {children}
    </div>
  )
}

function AddBtn({ onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="self-start min-h-[44px] -my-2 py-2 text-[13px] font-medium text-orange hover:text-[#B34400] transition-colors"
    >
      + {children}
    </button>
  )
}

function SubCard({ children, className = '' }) {
  return (
    <div className={`bg-[#F7F3EF] border border-[#E5DDD5] rounded-lg p-4 ${className}`}>
      {children}
    </div>
  )
}

/* ── Bank & credit card groups ──
   Checking, savings and cards each get their own colored band, icon and count, so the
   three read as separate stops instead of one long list. Each account card titles itself
   from what the client types ("Chase checking, ending 1234"), which makes progress visible. */

const ACCOUNT_KINDS = [
  {
    key: 'checkingAccounts', short: 'Checking', title: 'Checking accounts', noun: 'checking account',
    lastKey: 'accountNumber', lastLabel: 'Last four digits of account number', nickLabel: 'Account nickname',
    orgLabel: 'Bank', orgHint: 'e.g. Chase, Wells Fargo',
    accent: '#CC4E00', tint: '#FFF4EC', icon: 'bank',
  },
  {
    key: 'savingsAccounts', short: 'Savings', title: 'Savings accounts', noun: 'savings account',
    lastKey: 'accountNumber', lastLabel: 'Last four digits of account number', nickLabel: 'Account nickname',
    orgLabel: 'Bank', orgHint: 'e.g. Chase, Wells Fargo',
    accent: '#3B1E08', tint: '#F5EBD8', icon: 'savings',
  },
  {
    key: 'creditCards', short: 'Credit cards', title: 'Credit cards', noun: 'credit card',
    lastKey: 'lastFour', lastLabel: 'Last four digits of the card', nickLabel: 'Card nickname',
    orgLabel: 'Card issuer', orgHint: 'e.g. Amex, Capital One',
    accent: '#B8860B', tint: '#FFF9E0', icon: 'card',
  },
]

function KindIcon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'bank') return (<svg {...common}><path d="M3 10l9-6 9 6" /><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8" /><path d="M3 20h18" /></svg>)
  if (name === 'savings') return (<svg {...common}><path d="M19 11a7 7 0 0 0-7-6c-4 0-7 2.7-7 6 0 2 1 3.6 2.5 4.6V19h3v-2h3v2h3v-3.2c1-.6 1.8-1.5 2.2-2.6H21v-2.2z" /><circle cx="15.5" cy="10" r=".6" fill="currentColor" /></svg>)
  if (name === 'cake') return (<svg {...common}><path d="M4 21h16" /><path d="M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7" /><path d="M5 16c1.2 1 2.3 1 3.5 0s2.3-1 3.5 0 2.3 1 3.5 0 2.3-1 3.5 0" /><path d="M12 12V8" /><path d="M12 5.5c.8-.8.8-1.7 0-2.5-.8.8-.8 1.7 0 2.5z" /></svg>)
  if (name === 'megaphone') return (<svg {...common}><path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z" /><path d="M7 14l1.2 5h2.3L9.5 15" /><path d="M17 9a4 4 0 0 1 0 6" /><path d="M19.5 6.5a7.5 7.5 0 0 1 0 11" /></svg>)
  if (name === 'chat') return (<svg {...common}><path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-4 3.5V17H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" /><path d="M8 8.75h8M8 12.25h8" /></svg>)
  return (<svg {...common}><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3 10h18M7 15h3" /></svg>)
}

/* Colored band with an icon, same look as the bank and card groups. Used to give the
   lighter, personal sections (Just for fun, Final thoughts) some warmth. */
function ThemedBlock({ icon, title, sub, accent, tint, children }) {
  return (
    <div className="rounded-xl overflow-hidden border" style={{ borderColor: `${accent}40` }}>
      <div className="flex items-center gap-3 px-4 py-3 sm:min-h-[80px]" style={{ background: tint, borderBottom: `2px solid ${accent}` }}>
        <span className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-white" style={{ background: accent }}>
          <KindIcon name={icon} size={18} />
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-serif font-bold text-brown text-[17px] leading-[1.2]">{title}</p>
          {sub && <p className="text-[12px] text-muted">{sub}</p>}
        </div>
      </div>
      <div className="p-4 bg-white">{children}</div>
    </div>
  )
}

function LockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path fillRule="evenodd" d="M8 1a3.5 3.5 0 0 0-3.5 3.5V6H4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-.5V4.5A3.5 3.5 0 0 0 8 1Zm2 5V4.5a2 2 0 1 0-4 0V6h4Z" clipRule="evenodd" />
    </svg>
  )
}

function accountTitle(kind, a, i) {
  const name = a.institution.trim()
  const last = (a[kind.lastKey] || '').trim()
  if (!name && !last) return `${kind.short === 'Credit cards' ? 'Card' : kind.short} ${i + 1}`
  return [name || kind.short, kind.short === 'Credit cards' ? 'card' : kind.short.toLowerCase(), last.length === 4 ? `ending ${last}` : '']
    .filter(Boolean).join(' ')
}

function AccountGroup({ kind, items, onAdd, onRemove, onField, template }) {
  const filled = items.filter((a) => a.institution.trim()).length
  return (
    <div id={`acct-${kind.key}`} className="rounded-xl border scroll-mt-[96px]" style={{ borderColor: `${kind.accent}40` }}>
      {/* Group header: colored band, icon, name, count. No overflow clipping on the group,
          so the read-only tooltip can spill past it, which is why the corners are rounded here. */}
      <div className="flex items-center gap-3 px-4 py-3 rounded-t-xl" style={{ background: kind.tint, borderBottom: `2px solid ${kind.accent}` }}>
        <span className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-white" style={{ background: kind.accent }}>
          <KindIcon name={kind.icon} size={18} />
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-serif font-bold text-brown text-[17px] leading-[1.2]">{kind.title}</p>
          <p className="text-[12px] text-muted">Leave blank if you don&rsquo;t have one.</p>
        </div>
        <span className="shrink-0 text-[11px] font-semibold tracking-[0.06em] rounded-full px-2.5 py-1 bg-white/80 text-brown/70 border border-brown/10">
          {filled} added
        </span>
      </div>

      <div className="flex flex-col gap-3 p-4 bg-white rounded-b-xl">
        {items.map((a, i) => (
          <div key={i} className="card-in rounded-lg bg-[#FBF8F5] border border-[#E5DDD5] border-l-[3px] p-4" style={{ borderLeftColor: kind.accent }}>
            <div className="flex items-center justify-between gap-3 mb-3">
              <p className="text-[14px] font-semibold text-brown truncate">{accountTitle(kind, a, i)}</p>
              {i > 0 && (
                <button
                  type="button"
                  onClick={() => onRemove(i)}
                  className="shrink-0 text-[11px] font-semibold text-orange border border-orange rounded-full px-3 py-1 hover:bg-orange hover:text-white transition-colors"
                >
                  Remove
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[1.4fr_1fr] gap-3">
              <div className="sm:col-span-2"><Lbl>{kind.orgLabel}</Lbl><input type="text" value={a.institution} onChange={(e) => onField(i, 'institution', e.target.value)} placeholder={kind.orgHint} className={inp} /></div>
              <div><Lbl opt>{kind.nickLabel}</Lbl><input type="text" value={a.nickname} onChange={(e) => onField(i, 'nickname', e.target.value)} placeholder="e.g. Operating" className={inp} /></div>
              <div><Lbl>{kind.lastLabel}</Lbl><input type="text" inputMode="numeric" value={a[kind.lastKey]} onChange={(e) => onField(i, kind.lastKey, e.target.value.replace(/\D/g, '').slice(0, 4))} maxLength={4} placeholder="0000" className={`${inp} tracking-[0.2em]`} /></div>
            </div>
            {/* Sign-in details set apart, since they are the sensitive part. */}
            <div className="mt-4 pt-3 border-t border-dashed border-[#D9CFC6]">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-muted mb-2"><LockIcon /> Sign-in</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div><LoginLbl>Login / username</LoginLbl><input type="text" value={a.loginEmail} onChange={(e) => onField(i, 'loginEmail', e.target.value)} className={inp} /></div>
                <div><Lbl>Password</Lbl><input type="text" value={a.password} onChange={(e) => onField(i, 'password', e.target.value)} className={inp} /></div>
              </div>
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onAdd(template)}
          className="w-full min-h-[44px] rounded-lg border-[1.5px] border-dashed text-[13px] font-semibold transition-colors hover:bg-[#FBF8F5]"
          style={{ borderColor: `${kind.accent}66`, color: kind.accent === '#CC4E00' ? '#CC4E00' : '#3B1E08' }}
        >
          + Add another {kind.noun}
        </button>
      </div>
    </div>
  )
}

/* ── Chapters and the progress rail ──
   The form is grouped into four chapters. Each starts with a numbered divider, and a
   slim rail pinned under the site header shows all four: the one you're in is
   highlighted, finished ones get a check, and tapping one jumps to it. */

const CHAPTERS = [
  { id: 'ch-about', title: 'About you', line: 'Who you are and how to reach you.' },
  { id: 'ch-services', title: 'Your services', line: 'Pick what we’re taking on. The next section follows your picks.' },
  { id: 'ch-details', title: 'The details', line: 'The access and background we need for each service you picked.' },
  { id: 'ch-wrap', title: 'Wrap up', line: 'Sharing files, a little about you, and anything else.' },
]

function CheckMark({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

function ChapterDivider({ n, empty }) {
  const c = CHAPTERS[n]
  return (
    <div id={c.id} data-chapter={n} className="scroll-mt-[150px] pt-6 first:pt-0">
      <div className="flex items-center gap-4">
        <span className="shrink-0 w-12 h-12 rounded-full bg-brown text-cream font-serif font-bold text-[22px] flex items-center justify-center">
          {n + 1}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-[10.5px] font-semibold tracking-[0.22em] uppercase text-orange">Section {n + 1} of {CHAPTERS.length}</p>
          <h2 className="font-serif font-bold text-brown text-[24px] leading-[1.2]">{c.title}</h2>
        </div>
      </div>
      <p className="text-[14px] text-muted leading-[1.6] mt-2 pl-16">{empty || c.line}</p>
    </div>
  )
}

function ProgressRail({ current, done }) {
  return (
    <nav
      aria-label="Form progress"
      className="sticky top-[76px] max-md:top-[68px] z-[60] -mx-1 px-3 py-2.5 rounded-xl bg-cream/95 backdrop-blur-[8px] border border-brown/10 shadow-[0_4px_18px_rgba(59,30,8,0.08)]"
    >
      <ol className="list-none m-0 p-0 grid grid-cols-4 gap-2">
        {CHAPTERS.map((c, i) => {
          const isDone = done[i]
          const isCurrent = current === i
          return (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                aria-current={isCurrent ? 'step' : undefined}
                className="group flex flex-col gap-1.5 no-underline"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className={`shrink-0 w-6 h-6 rounded-full text-[11.5px] font-bold flex items-center justify-center transition-colors duration-200 ${
                      isDone ? 'bg-orange text-cream' : isCurrent ? 'bg-brown text-cream' : 'bg-white text-brown/50 border border-brown/15'
                    }`}
                  >
                    {isDone ? <CheckMark /> : i + 1}
                  </span>
                  <span
                    className={`text-[12.5px] font-semibold truncate transition-colors duration-200 ${
                      isCurrent ? 'text-brown' : 'text-brown/55 group-hover:text-brown'
                    } ${isCurrent ? '' : 'max-sm:hidden'}`}
                  >
                    {c.title}
                  </span>
                </span>
                <span className="block h-[4px] rounded-full bg-brown/10 overflow-hidden">
                  <span
                    className="block h-full rounded-full bg-orange transition-[width] duration-300 ease-out"
                    style={{ width: isDone ? '100%' : isCurrent ? '45%' : '0%' }}
                  />
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/* Flips to true once the form has mounted. Sections that appear after that (because a
   service was ticked) ease in instead of popping, and the page scroll stays put. */
let formMounted = false

function SectionCard({ badge, title, description, children }) {
  const [late] = useState(() => formMounted)
  return (
    <div className={`bg-white border border-[#E5DDD5] rounded-xl p-6 flex flex-col gap-5 ${late ? 'card-in' : ''}`}>
      <div>
        {badge && (
          <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-orange/75 mb-2">
            {badge}
          </p>
        )}
        {title && (
          <h2 className="font-serif font-bold text-brown text-[20px] leading-[1.2]">{title}</h2>
        )}
        {description && (
          <p className="text-[14px] text-muted leading-[1.65] mt-2">{description}</p>
        )}
      </div>
      {children}
    </div>
  )
}

function ServiceCheckbox({ id, label, checked, onToggle }) {
  return (
    <label
      className={`flex items-start gap-2.5 border rounded-lg px-3 py-2.5 cursor-pointer transition-[color,background-color,border-color,scale] duration-150 active:scale-[0.98] ${
        checked ? 'border-[1.5px] border-orange bg-cream' : 'border-[#D1C4B8] bg-white hover:border-orange/40'
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onToggle(id)}
        className="mt-0.5 accent-orange shrink-0"
      />
      <span className="text-[13px] text-brown leading-[1.4]">{label}</span>
    </label>
  )
}

function ContactMethodCheckbox({ label, checked, onToggle }) {
  return (
    <label
      className={`flex items-center justify-center gap-2 border rounded-lg px-2.5 py-2 min-h-[43px] cursor-pointer transition-colors flex-1 min-w-[84px] ${
        checked ? 'border-[1.5px] border-orange bg-cream' : 'border-[#D1C4B8] bg-white hover:border-orange/40'
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onToggle(label)}
        className="accent-orange shrink-0"
      />
      <span className="text-[13px] text-brown leading-[1.4]">{label}</span>
    </label>
  )
}

function LaunchCheckbox({ label, checked, onToggle }) {
  return (
    <label
      className={`flex items-start gap-2.5 border rounded-lg px-3 py-2.5 cursor-pointer transition-[color,background-color,border-color,scale] duration-150 active:scale-[0.98] ${
        checked ? 'border-[1.5px] border-orange bg-cream' : 'border-[#D1C4B8] bg-white hover:border-orange/40'
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onToggle(label)}
        className="mt-0.5 accent-orange shrink-0"
      />
      <span className="text-[13px] text-brown leading-[1.4]">{label}</span>
    </label>
  )
}

function RadioPillRow({ value, label, selected, onSelect }) {
  return (
    <label
      className={`flex items-center gap-3 border rounded-lg px-4 py-3 cursor-pointer transition-colors w-full ${
        selected ? 'border-orange bg-cream' : 'border-[#D1C4B8] bg-white hover:border-orange/40'
      }`}
    >
      <input
        type="radio"
        value={value}
        checked={selected}
        onChange={() => onSelect(value)}
        className="accent-orange shrink-0"
      />
      <span className="text-[14px] text-brown">{label}</span>
    </label>
  )
}

// Numbered list of single-line entries (used by Coaching goals and Workflows)
function ListRows({ items, onChange, placeholder }) {
  return (
    <div className="flex flex-col gap-1">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-3">
          <span className="text-[13px] text-muted w-5 shrink-0 text-right select-none">{i + 1}</span>
          <input
            type="text"
            value={item}
            onChange={(e) => {
              const updated = [...items]
              updated[i] = e.target.value
              onChange(updated)
            }}
            className="flex-1 border-0 border-b border-[#D1C4B8] rounded-none px-1 py-2 text-[14px] text-brown bg-transparent outline-none focus:border-orange transition-colors placeholder:text-[#C4A98A]"
            placeholder={placeholder}
          />
          {i > 0 && (
            <button
              type="button"
              onClick={() => onChange(items.filter((_, ri) => ri !== i))}
              className="text-[11px] font-semibold text-orange border border-orange rounded-full px-3 py-1 hover:bg-orange hover:text-white transition-colors shrink-0"
            >
              Remove
            </button>
          )}
        </div>
      ))}
    </div>
  )
}

// Reusable software credential block (used in sections 9 and 13)
function SoftwareBlock({ data, onChange }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="sm:col-span-2">
        <Lbl>Software name</Lbl>
        <input type="text" value={data.name} onChange={(e) => onChange('name', e.target.value)} className={inp} />
      </div>
      <div className="sm:col-span-2">
        <Lbl>Login URL</Lbl>
        <input type="text" value={data.loginUrl} onChange={(e) => onChange('loginUrl', e.target.value)} placeholder="https://" className={inp} />
      </div>
      <div>
        <Lbl>Username / login email</Lbl>
        <input type="text" value={data.username} onChange={(e) => onChange('username', e.target.value)} className={inp} />
      </div>
      <div>
        <Lbl>Password</Lbl>
        <input type="text" value={data.password} onChange={(e) => onChange('password', e.target.value)} className={inp} />
      </div>
      <div className="sm:col-span-2">
        <Lbl>What it&apos;s used for</Lbl>
        <input type="text" value={data.purpose} onChange={(e) => onChange('purpose', e.target.value)} className={inp} />
      </div>
    </div>
  )
}

function SubmittedDialog({ onClose }) {
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="submitted-heading"
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ backgroundColor: 'rgba(59,30,8,0.6)' }}
    >
      {/* Deliberately no click-to-dismiss on the backdrop. A stray tap beside
          the dialog would navigate the client away from their own submission. */}
      <div className="bg-white border border-[#E5DDD5] rounded-xl p-8 w-full max-w-[380px] text-center">
        <svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="mx-auto mb-4"
        >
          <circle cx="28" cy="28" r="26" fill="#EAF3EC" stroke="#2F7A4F" strokeWidth="2" />
          <path
            d="M17 28.5l7.5 7.5L39 21"
            stroke="#2F7A4F"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <h2 id="submitted-heading" className="font-serif font-bold text-brown text-[22px] leading-[1.25] mb-6">
          Submitted Successfully
        </h2>
        <button
          type="button"
          autoFocus
          onClick={onClose}
          className="w-full bg-white text-orange border border-orange text-[15px] font-semibold px-8 py-3 rounded-lg transition-colors duration-150 hover:bg-orange hover:text-white"
        >
          Close
        </button>
      </div>
    </div>
  )
}

// ── Initial state ─────────────────────────────────────────────────────────────

const INIT = {
  // About Your Business
  legalBusinessName: '', dba: '', ownerName: '', contactMethods: [], primaryBusinessEmail: '', primaryBusinessPhone: '',
  businessAddress: '', entityType: '', entityTypeOther: '',
  stateOfFormation: '', ein: '', fiscalYearEnd: '',
  hasTaxPreparer: '',
  taxPreparer: { name: '', firmName: '', email: '', phone: '' },

  // Contacts
  additionalContacts: [{ ...CONTACT_T }],

  // Services
  selectedServices: [], futureServices: '',

  // Accounting Software
  accountingSoftware: '', accountingSoftwareOther: '', accountingSoftwareEmail: '', accountingSoftwarePassword: '', accountingSoftwareNotes: '',
  qboPlan: '', qboBankFeeds: '', qboEmail: '', qboPassword: '',

  // Bank Accounts
  checkingAccounts: [{ ...BANK_T }],
  savingsAccounts:  [{ ...BANK_T }],
  creditCards:      [{ ...CC_T }],
  accountsNotes: '',

  // Sales Tax
  salesTaxStates: [{ ...SALES_TAX_T }],
  salesTaxSoftware: '', salesTaxNotes: '',

  // Payroll
  payrollService: '', payrollServiceOther: '', payrollFrequency: '', payrollFrequencyOther: '', w2Employees: '',
  contractors1099: '', payrollEmail: '', payrollPassword: '', payrollNotes: '',

  // 1099
  contractorCount: '', w9OnFile: '', notes1099: '',

  // Systems that feed your books
  hasOtherSystems: '', otherSystems: [{ ...SOFTWARE_T }], otherSystemsNotes: '',

  // Advisory
  advisoryAccountsAccurate: '', advisoryNotes: '',

  // Project Profitability
  projectTrackingLocation: '', projectOrganization: '',
  projectOpSoftware: '', profitabilityNotes: '',

  // Coaching
  coachingGoals: [''], coachingNotes: '',

  // Software Implementation
  implementationBackground: '',
  implementationSoftware: [{ ...SOFTWARE_T }],

  // Workflow Design
  workflows: [''], workflowNotes: '',

  // Business Launch
  launchItems: [], launchNotes: '',

  // Just For Fun
  birthday: '', socialPlatform: '', socialHandle: '',

  // Final Notes
  finalNotes: '',
}

// ── Main component ────────────────────────────────────────────────────────────

export default function IntakeForm() {
  const [fields, setFields] = useState(INIT)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [showDialog, setShowDialog] = useState(false)

  // Which chapter is on screen: the last divider whose top has passed the rail.
  const [chapter, setChapter] = useState(0)
  const [reachedWrap, setReachedWrap] = useState(false)
  useEffect(() => {
    let frame = 0
    function measure() {
      frame = 0
      const dividers = [...document.querySelectorAll('[data-chapter]')]
      let cur = 0
      for (const d of dividers) {
        if (d.getBoundingClientRect().top < 200) cur = Number(d.dataset.chapter)
      }
      // At the very bottom, the last chapter is current even if its divider never reaches the top.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = CHAPTERS.length - 1
      setChapter(cur)
      if (cur === CHAPTERS.length - 1) setReachedWrap(true)
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
  useEffect(() => {
    formMounted = true
    return () => { formMounted = false }
  }, [])
  const [submitError, setSubmitError] = useState('')

  // ── State helpers ──────────────────────────────────────────────────────────

  function sf(key, val) {
    setFields((f) => ({ ...f, [key]: val }))
  }

  function sn(key, sub, val) {
    setFields((f) => ({ ...f, [key]: { ...f[key], [sub]: val } }))
  }

  function ua(key, idx, sub, val) {
    setFields((f) => {
      const arr = [...f[key]]
      arr[idx] = { ...arr[idx], [sub]: val }
      return { ...f, [key]: arr }
    })
  }

  function aa(key, tmpl) {
    setFields((f) => ({ ...f, [key]: [...f[key], { ...tmpl }] }))
  }

  function ra(key, idx) {
    setFields((f) => ({ ...f, [key]: f[key].filter((_, i) => i !== idx) }))
  }

  function toggleService(id) {
    const s = fields.selectedServices
    sf('selectedServices', s.includes(id) ? s.filter((x) => x !== id) : [...s, id])
  }

  function toggleContactMethod(method) {
    const m = fields.contactMethods
    sf('contactMethods', m.includes(method) ? m.filter((x) => x !== method) : [...m, method])
  }

  function toggleLaunch(label) {
    const l = fields.launchItems
    sf('launchItems', l.includes(label) ? l.filter((x) => x !== label) : [...l, label])
  }

  // ── Conditional visibility ─────────────────────────────────────────────────

  const svcs = fields.selectedServices
  const showLegalSection   = ['txn-categorization','sales-tax-filing','payroll-support','1099-prep'].some((s) => svcs.includes(s))
  const showAccounting     = [...FOUNDATION_IDS, ...ADVISORY_IDS].some((s) => svcs.includes(s))
  const showBankAccounts   = ['txn-categorization','1099-prep'].some((s) => svcs.includes(s))
  const showSalesTax       = svcs.includes('sales-tax-filing')
  const showPayroll        = svcs.includes('payroll-support')
  const show1099           = svcs.includes('1099-prep')
  const showOtherSystems   = svcs.includes('txn-categorization')
  const payrollAlsoSelected = svcs.includes('payroll-support')
  const showAdvisory       =
    ['fpa','cash-flow','budgeting'].some((s) => svcs.includes(s)) &&
    !FOUNDATION_IDS.some((s) => svcs.includes(s))
  const showProjectProfit  = svcs.includes('project-profitability')
  const showCoaching       = svcs.includes('coaching')
  const showSoftwareImpl   = svcs.includes('software-implementation')
  const showWorkflow       = svcs.includes('workflow-design')
  const showBusinessLaunch = svcs.includes('business-launch')

  const showPhoneField = fields.contactMethods.includes('Call') || fields.contactMethods.includes('Text')

  const showQBO = fields.accountingSoftware === 'QuickBooks Online'
  // The software they named, for the access card. Spreadsheets and "none" need no login.
  const softwareName =
    fields.accountingSoftware === 'Other' ? fields.accountingSoftwareOther.trim() : fields.accountingSoftware
  const CLOUD_ACCESS = !NO_LOGIN_SOFTWARE.includes(fields.accountingSoftware)
  const usesUsername = USERNAME_LOGIN_SOFTWARE.includes(fields.accountingSoftware)
  const showProjectAccounting = ['accounting','both'].includes(fields.projectTrackingLocation)
  const showProjectOpSW       = ['operational','both'].includes(fields.projectTrackingLocation)

  // Chapter check marks in the progress rail.
  const chapterDone = [
    Boolean(fields.legalBusinessName.trim() && fields.ownerName.trim() && fields.contactMethods.length),
    fields.selectedServices.length > 0,
    fields.selectedServices.length > 0 && reachedWrap,
    submitted,
  ]

  // ── Submit ─────────────────────────────────────────────────────────────────

  async function handleSubmit() {
    const missingFields = []
    if (!fields.legalBusinessName.trim()) missingFields.push('Legal business name')
    if (!fields.ownerName.trim()) missingFields.push('Name of primary contact')
    if (fields.contactMethods.length === 0) missingFields.push('How can we reach you')
    const phoneDigits = fields.primaryBusinessPhone.replace(/\D/g, '')
    if (phoneDigits.length > 0 && phoneDigits.length !== 10) missingFields.push('Phone number of primary contact')
    if (fields.selectedServices.length === 0) missingFields.push('At least one service selection')
    // Optional when the accounting software is also the project software (Studio Designer,
    // Design Manager), since most of what feeds the books already lives there.
    if (showOtherSystems && !usesUsername && !fields.hasOtherSystems) {
      missingFields.push('Do you use other software that holds details about your transactions')
    }

    if (missingFields.length > 0) {
      setSubmitError(`Please complete the following before submitting: ${missingFields.join(', ')}`)
      return
    }

    setLoading(true)
    setSubmitError('')

    const payload = {
      submissionId: `CCC-${Date.now()}`,
      submittedAt: new Date().toISOString(),
      fields,
      visibility: {
        showLegalSection, showAccounting, showBankAccounts, showSalesTax,
        showPayroll, show1099, showOtherSystems, showAdvisory,
        showProjectProfit, showCoaching, showSoftwareImpl, showWorkflow,
        showBusinessLaunch, showPhoneField, showQBO,
        showProjectAccounting, showProjectOpSW,
        hasOtherSystems: fields.hasOtherSystems === 'Yes',
      },
    }

    try {
      const res  = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()

      if (data.success) {
        setSubmitted(true)
        // Let the button land on "Sent" before the confirmation dialog opens.
        setTimeout(() => setShowDialog(true), 800)
      } else {
        setSubmitError('Something went wrong. Please try again or email hello@canopycreativeco.com')
      }
    } catch {
      setSubmitError('Something went wrong. Please try again or email hello@canopycreativeco.com')
    } finally {
      setLoading(false)
    }
  }

  // ── JSX ────────────────────────────────────────────────────────────────────

  return (
    <div className="flex flex-col gap-5">

      {/* ── HEADER CARD ── */}
      <div className="bg-brown rounded-xl p-8">
        <p className="text-[11px] font-bold tracking-[0.28em] uppercase text-orange mb-3" style={{ fontFamily: "'Alta', serif" }}>
          Canopy Creative Co.
        </p>
        <h1 className="font-serif font-bold text-cream text-[28px] leading-[1.2] mb-3">
          Client intake form
        </h1>
        <p className="text-[14px] leading-[1.7]" style={{ color: 'rgba(253,246,236,0.65)' }}>
          Thank you for choosing Canopy Creative Co. This form helps us get everything in place
          before your onboarding call. All information is kept strictly confidential.
        </p>
      </div>
      <p className="flex items-start gap-1.5 text-[12px] leading-[1.6] mt-3" style={{ color: '#1a1a1a' }}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-[12px] h-[12px] shrink-0 mt-[2px]">
          <path fillRule="evenodd" d="M8 1a3.5 3.5 0 0 0-3.5 3.5V6H4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-.5V4.5A3.5 3.5 0 0 0 8 1Zm2 5V4.5a2 2 0 1 0-4 0V6h4Z" clipRule="evenodd" />
        </svg>
        <span>Submitted securely over an encrypted connection. Your information is shared only with the Canopy Creative Co team and is never sold or shared with third parties.</span>
      </p>

      <ProgressRail current={chapter} done={chapterDone} />

      <ChapterDivider n={0} />

      {/* ── 1A: ABOUT YOUR BUSINESS (always shown) ── */}
      <SectionCard badge="Getting Started" title="About your business">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Lbl req>Legal business name</Lbl>
            <input type="text" value={fields.legalBusinessName} onChange={(e) => sf('legalBusinessName', e.target.value)} className={inp} />
          </div>
          <div className="sm:col-span-2">
            <Lbl opt>Doing Business As (DBA)</Lbl>
            <Hint>Only if different from your legal business name</Hint>
            <input type="text" value={fields.dba} onChange={(e) => sf('dba', e.target.value)} className={inp} />
          </div>
          <div>
            <Lbl req>Name of primary contact</Lbl>
            <input type="text" value={fields.ownerName} onChange={(e) => sf('ownerName', e.target.value)} className={inp} />
          </div>
          <div>
            <div className="flex items-baseline gap-2 mb-1">
              <label className="block text-[13px] font-medium text-brown shrink-0">
                How can we reach you?<span className="text-red-500 ml-0.5">*</span>
              </label>
              <span className="flex-1 text-center text-[12px] text-muted italic">Check all that work.</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Email','Call','Text'].map((m) => (
                <ContactMethodCheckbox
                  key={m}
                  label={m}
                  checked={fields.contactMethods.includes(m)}
                  onToggle={toggleContactMethod}
                />
              ))}
            </div>
          </div>
          <div>
            <Lbl>Email address of primary contact</Lbl>
            <input type="email" value={fields.primaryBusinessEmail} onChange={(e) => sf('primaryBusinessEmail', e.target.value)} className={inp} />
          </div>
          <div>
            <Lbl>Phone number of primary contact</Lbl>
            <input type="tel" value={formatPhone(fields.primaryBusinessPhone)} onChange={(e) => sf('primaryBusinessPhone', e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="(555) 000-0000" className={inp} />
          </div>
        </div>
      </SectionCard>

      {/* ── 2: ADDITIONAL CONTACTS ── */}
      <SectionCard
        badge="Your Team"
        title="Additional points of contact"
        description="Anyone else on your team we should copy on communications or have access to reach? Add as many as apply."
      >
        <div className="flex flex-col gap-4">
          {fields.additionalContacts.map((c, i) => (
            <SubCard key={i}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-muted">
                  Contact {i + 1}
                </p>
                {i > 0 && (
                  <button
                    type="button"
                    onClick={() => ra('additionalContacts', i)}
                    className="text-[11px] font-semibold text-orange border border-orange rounded-full px-3 py-1 hover:bg-orange hover:text-white transition-colors"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <Lbl>Name</Lbl>
                  <input type="text" value={c.name} onChange={(e) => ua('additionalContacts',i,'name',e.target.value)} className={inp} />
                </div>
                <div>
                  <Lbl>Role / title</Lbl>
                  <input type="text" value={c.role} onChange={(e) => ua('additionalContacts',i,'role',e.target.value)} className={inp} />
                </div>
                <div>
                  <Lbl>Email</Lbl>
                  <input type="email" value={c.email} onChange={(e) => ua('additionalContacts',i,'email',e.target.value)} className={inp} />
                </div>
                <div>
                  <Lbl opt>Phone</Lbl>
                  <input type="tel" value={c.phone} onChange={(e) => ua('additionalContacts',i,'phone',e.target.value)} className={inp} />
                </div>
              </div>
            </SubCard>
          ))}
          <AddBtn onClick={() => aa('additionalContacts', CONTACT_T)}>Add another contact</AddBtn>
        </div>
      </SectionCard>

      <ChapterDivider n={1} />

      {/* ── 3: SERVICES ── */}
      <SectionCard
        badge="Your Services"
        title={<>Which services are you signing on for? <span className="text-red-500">*</span></>}
        description="Select everything that applies. We'll ask for the relevant details below based on your selections."
      >
        <div className="flex flex-col gap-5">
          {/* The Roots */}
          <div>
            <div className="text-center">
              <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-white bg-orange rounded-full px-3 py-1 mb-3">
                Foundation
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ROOTS_SERVICES.map((s) => (
                <ServiceCheckbox key={s.id} id={s.id} label={s.label} checked={svcs.includes(s.id)} onToggle={toggleService} />
              ))}
            </div>
          </div>

          {/* The Canopy */}
          <div>
            <div className="text-center">
              <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-white bg-orange rounded-full px-3 py-1 mb-3">
                Advisory
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CANOPY_SERVICES.map((s) => (
                <ServiceCheckbox key={s.id} id={s.id} label={s.label} checked={svcs.includes(s.id)} onToggle={toggleService} />
              ))}
            </div>
          </div>

          {/* The Build */}
          <div>
            <div className="text-center">
              <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-white bg-orange rounded-full px-3 py-1 mb-3">
                Operations &amp; Systems
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {BUILD_SERVICES.map((s) => (
                <ServiceCheckbox key={s.id} id={s.id} label={s.label} checked={svcs.includes(s.id)} onToggle={toggleService} />
              ))}
            </div>
          </div>

          <Divider />

          <div>
            <Lbl opt>Services I&apos;m interested in down the road</Lbl>
            <Hint>Not signing on for a service today but want to flag interest for later? Add a note here.</Hint>
            <textarea value={fields.futureServices} onChange={(e) => sf('futureServices', e.target.value)} rows={3} className={ta} />
          </div>
        </div>
      </SectionCard>

      <ChapterDivider
        n={2}
        empty={fields.selectedServices.length === 0 ? 'Pick at least one service above, and the questions for it will show up here.' : null}
      />

      {/* ── 1B: LEGAL & TAX INFORMATION (conditional) ── */}
      {showLegalSection && (
        <SectionCard badge="Legal & Tax Information" title="Legal & tax information">
          <NotePill>
            Please make sure your answers match your official legal documents exactly. This information
            is used for tax filings, 1099s, and other compliance work, so accuracy here really matters.
            When in doubt, refer to your EIN letter, articles of organization, or any documents from
            your state registration.
          </NotePill>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <Lbl>Business address</Lbl>
              <input type="text" value={fields.businessAddress} onChange={(e) => sf('businessAddress', e.target.value)} className={inp} />
            </div>
            <div>
              <Lbl>Entity type</Lbl>
              <select value={fields.entityType} onChange={(e) => sf('entityType', e.target.value)} className={sel}>
                <option value="">Select…</option>
                {['Sole proprietorship','Single-member LLC','Multi-member LLC','S-Corp','C-Corp',
                  'LLC taxed as S-Corp','LLC taxed as C-Corp','Partnership','Other'].map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>
            {fields.entityType === 'Other' && (
              <div>
                <Lbl>Please specify entity type</Lbl>
                <input type="text" value={fields.entityTypeOther} onChange={(e) => sf('entityTypeOther', e.target.value)} className={inp} />
              </div>
            )}
            <div>
              <Lbl>State of formation</Lbl>
              <select value={fields.stateOfFormation} onChange={(e) => sf('stateOfFormation', e.target.value)} className={sel}>
                <option value="">Select a state…</option>
                {US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <Lbl>EIN</Lbl>
              <input type="text" inputMode="numeric" value={fields.ein} onChange={(e) => sf('ein', formatEIN(e.target.value))} maxLength={10} placeholder="XX-XXXXXXX" className={inp} />
            </div>
            <div>
              <Lbl>Fiscal year end</Lbl>
              <select value={fields.fiscalYearEnd} onChange={(e) => sf('fiscalYearEnd', e.target.value)} className={sel}>
                <option value="">Select…</option>
                {['March 31','June 30','September 30','December 31','Other'].map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>
          </div>
          <Divider />
          <div className="flex flex-col gap-3">
            <div>
              <Lbl>Do you currently have a tax preparer?</Lbl>
              <Hint>Either a CPA or tax professional</Hint>
            </div>
            <div className="flex flex-col gap-2">
              {[
                { value: 'yes',          label: 'Yes' },
                { value: 'no-recommend', label: "No, and I'd like a recommendation" },
                { value: 'no-ok',        label: "No, and I'm all set without one" },
              ].map((opt) => (
                <RadioPillRow
                  key={opt.value}
                  value={opt.value}
                  label={opt.label}
                  selected={fields.hasTaxPreparer === opt.value}
                  onSelect={(v) => sf('hasTaxPreparer', v)}
                />
              ))}
            </div>
            {fields.hasTaxPreparer === 'yes' && (
              <SubCard>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-muted mb-3">Tax preparer details</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div><Lbl>Name</Lbl><input type="text" value={fields.taxPreparer.name} onChange={(e) => sn('taxPreparer','name',e.target.value)} className={inp} /></div>
                  <div><Lbl>Firm name</Lbl><input type="text" value={fields.taxPreparer.firmName} onChange={(e) => sn('taxPreparer','firmName',e.target.value)} className={inp} /></div>
                  <div><Lbl>Email</Lbl><input type="email" value={fields.taxPreparer.email} onChange={(e) => sn('taxPreparer','email',e.target.value)} className={inp} /></div>
                  <div><Lbl>Phone</Lbl><input type="tel" value={fields.taxPreparer.phone} onChange={(e) => sn('taxPreparer','phone',e.target.value)} className={inp} /></div>
                </div>
              </SubCard>
            )}
          </div>
        </SectionCard>
      )}

      {/* ── 4: ACCOUNTING SOFTWARE (conditional) ── */}
      {showAccounting && (
      <SectionCard badge="Accounting" title="Accounting software">
        <div className="flex flex-col gap-4">
          <div>
            <Lbl>Accounting software</Lbl>
            <select value={fields.accountingSoftware} onChange={(e) => sf('accountingSoftware', e.target.value)} className={sel}>
              <option value="">Select…</option>
              {ACCOUNTING_SOFTWARE.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
            {fields.accountingSoftware === 'Other' && (
              <div className="mt-3">
                <Lbl>Please specify</Lbl>
                <input type="text" value={fields.accountingSoftwareOther} onChange={(e) => sf('accountingSoftwareOther', e.target.value)} className={inp} />
              </div>
            )}
          </div>
          {/* Same access path for every platform. QuickBooks Online keeps its two extra
              questions and its own login fields, which the Apps Script reads as qbo*. */}
          {showQBO && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Lbl>QuickBooks Online plan</Lbl>
                <select value={fields.qboPlan} onChange={(e) => sf('qboPlan', e.target.value)} className={sel}>
                  <option value="">Select…</option>
                  {['Simple Start','Essentials','Plus','Advanced','Not sure'].map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <Lbl>Bank feeds connected?</Lbl>
                <select value={fields.qboBankFeeds} onChange={(e) => sf('qboBankFeeds', e.target.value)} className={sel}>
                  <option value="">Select…</option>
                  {['Yes','No','Not sure'].map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            </div>
          )}

          {softwareName && CLOUD_ACCESS && (
            <SubCard>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-muted mb-3">
                {softwareName} access
              </p>
              {showQBO ? (
                <NotePill>
                  <strong className="font-semibold text-brown">Easiest way:</strong> invite us as your
                  accounting firm, and skip entering the login information below.
                  <ol className="list-decimal pl-5 mt-2 space-y-1">
                    {QBO_INVITE_STEPS.map((step, i) => (
                      <li key={i}>
                        {step}
                        {i === 4 && (
                          <span className="block mt-1"><CopyEmail email={ACCESS_EMAIL} /></span>
                        )}
                      </li>
                    ))}
                  </ol>
                </NotePill>
              ) : usesUsername ? null : (
                <NotePill>
                  <strong className="font-semibold text-brown">Easiest way:</strong>{' '}
                  {fields.accountingSoftware === 'Xero' ? (
                    <>invite <CopyEmail email={ACCESS_EMAIL} /> as your accountant in Xero</>
                  ) : (
                    <>
                      add <CopyEmail email={ACCESS_EMAIL} /> as a user in {softwareName}, with a role
                      that can see your accounting records
                    </>
                  )}
                  , and skip entering the login information below.
                </NotePill>
              )}
              <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${usesUsername ? '' : 'mt-4'}`}>
                <div>
                  <Lbl opt={!usesUsername}>{usesUsername ? 'Username or email' : 'Login email'}</Lbl>
                  <input type={usesUsername ? 'text' : 'email'} value={showQBO ? fields.qboEmail : fields.accountingSoftwareEmail} onChange={(e) => sf(showQBO ? 'qboEmail' : 'accountingSoftwareEmail', e.target.value)} className={inp} />
                </div>
                <div>
                  <Lbl opt={!usesUsername}>Password</Lbl>
                  <input type="text" value={showQBO ? fields.qboPassword : fields.accountingSoftwarePassword} onChange={(e) => sf(showQBO ? 'qboPassword' : 'accountingSoftwarePassword', e.target.value)} className={inp} />
                </div>
              </div>
            </SubCard>
          )}

          <div>
            <Lbl opt>Anything else you would like to share about your accounting software?</Lbl>
            <textarea value={fields.accountingSoftwareNotes} onChange={(e) => sf('accountingSoftwareNotes', e.target.value)} rows={3} className={ta} />
          </div>
        </div>
      </SectionCard>
      )}

      {/* ── 5: BANK ACCOUNTS (conditional) ── */}
      {showBankAccounts && (
        <SectionCard badge="Bank & Credit Card Access" title="Business bank & credit card accounts">
          <div className="flex flex-col gap-6">
            <NotePill>
              Login credentials are required for specific services offered by Canopy Creative Co. Share read-only account access whenever possible.
            </NotePill>

            {/* Quick jump between the three groups, with a live count for each. */}
            <nav aria-label="Account types" className="flex flex-wrap gap-2">
              {ACCOUNT_KINDS.map((k) => (
                <a
                  key={k.key}
                  href={`#acct-${k.key}`}
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12.5px] font-semibold text-brown no-underline transition-colors hover:bg-cream"
                  style={{ borderColor: `${k.accent}55` }}
                >
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-white" style={{ background: k.accent }}>
                    <KindIcon name={k.icon} size={12} />
                  </span>
                  {k.short}
                  <span className="text-muted font-normal">{fields[k.key].filter((a) => a.institution.trim()).length}</span>
                </a>
              ))}
            </nav>

            {ACCOUNT_KINDS.map((k) => (
              <AccountGroup
                key={k.key}
                kind={k}
                items={fields[k.key]}
                template={k.key === 'creditCards' ? CC_T : BANK_T}
                onAdd={(t) => aa(k.key, t)}
                onRemove={(i) => ra(k.key, i)}
                onField={(i, sub, val) => ua(k.key, i, sub, val)}
              />
            ))}

            <div>
              <Lbl opt>Anything else you would like to share about your accounts?</Lbl>
              <textarea value={fields.accountsNotes} onChange={(e) => sf('accountsNotes', e.target.value)} rows={3} className={ta} />
            </div>
          </div>
        </SectionCard>
      )}

      {/* ── 6: SALES TAX FILING (conditional) ── */}
      {showSalesTax && (
        <SectionCard badge="Sales Tax" title="Sales tax filing">
          <div className="flex flex-col gap-4">
            {fields.salesTaxStates.map((s, i) => (
              <SubCard key={i}>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-muted">
                    State {i + 1}
                  </p>
                  {i > 0 && (
                    <button
                      type="button"
                      onClick={() => ra('salesTaxStates', i)}
                      className="text-[11px] font-semibold text-orange border border-orange rounded-full px-3 py-1 hover:bg-orange hover:text-white transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <Lbl>State</Lbl>
                    <select value={s.state} onChange={(e) => ua('salesTaxStates',i,'state',e.target.value)} className={sel}>
                      <option value="">Select a state…</option>
                      {US_STATES.map((st) => <option key={st} value={st}>{st}</option>)}
                    </select>
                  </div>
                  <div><Lbl>Sales tax ID / permit number</Lbl><input type="text" value={s.taxId} onChange={(e) => ua('salesTaxStates',i,'taxId',e.target.value)} className={inp} /></div>
                  <div>
                    <Lbl>Filing frequency</Lbl>
                    <select value={s.frequency} onChange={(e) => ua('salesTaxStates',i,'frequency',e.target.value)} className={sel}>
                      <option value="">Select…</option>
                      {['Monthly','Quarterly','Annually'].map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                  <div><Lbl>Portal website</Lbl><input type="text" value={s.portalWebsite} onChange={(e) => ua('salesTaxStates',i,'portalWebsite',e.target.value)} placeholder="https://" className={inp} /></div>
                  <div><Lbl>Portal username / login email</Lbl><input type="text" value={s.username} onChange={(e) => ua('salesTaxStates',i,'username',e.target.value)} className={inp} /></div>
                  <div><Lbl>Password</Lbl><input type="text" value={s.password} onChange={(e) => ua('salesTaxStates',i,'password',e.target.value)} className={inp} /></div>
                </div>
              </SubCard>
            ))}
            <AddBtn onClick={() => aa('salesTaxStates', SALES_TAX_T)}>Add another state</AddBtn>
            <Divider />
            <div>
              <Lbl>Do you use a sales tax software?</Lbl>
              <select value={fields.salesTaxSoftware} onChange={(e) => sf('salesTaxSoftware', e.target.value)} className={sel}>
                <option value="">Select…</option>
                {['No, we file manually','Avalara','TaxJar','Vertex','Other'].map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <Lbl opt>Anything else you would like to share about your sales tax situation?</Lbl>
              <textarea value={fields.salesTaxNotes} onChange={(e) => sf('salesTaxNotes', e.target.value)} rows={3} className={ta} />
            </div>
          </div>
        </SectionCard>
      )}

      {/* ── 7: PAYROLL (conditional) ── */}
      {showPayroll && (
        <SectionCard badge="Payroll" title="Payroll support">
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Lbl>Payroll service</Lbl>
                <select value={fields.payrollService} onChange={(e) => sf('payrollService', e.target.value)} className={sel}>
                  <option value="">Select…</option>
                  {['QuickBooks Payroll','Gusto','ADP','Paychex','Rippling','Square Payroll','Other'].map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
                {fields.payrollService === 'Other' && (
                  <div className="mt-3">
                    <Lbl>Please specify payroll service</Lbl>
                    <input type="text" value={fields.payrollServiceOther} onChange={(e) => sf('payrollServiceOther', e.target.value)} className={inp} />
                  </div>
                )}
              </div>
              <div>
                <Lbl>Pay frequency</Lbl>
                <select value={fields.payrollFrequency} onChange={(e) => sf('payrollFrequency', e.target.value)} className={sel}>
                  <option value="">Select…</option>
                  {['Weekly','Bi-weekly','Semi-monthly','Monthly','Other'].map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
                {fields.payrollFrequency === 'Other' && (
                  <div className="mt-3">
                    <Lbl>Please describe your pay frequency</Lbl>
                    <input type="text" value={fields.payrollFrequencyOther} onChange={(e) => sf('payrollFrequencyOther', e.target.value)} className={inp} />
                  </div>
                )}
              </div>
              <div>
                <Lbl>Number of W-2 employees</Lbl>
                <input type="number" min="0" value={fields.w2Employees} onChange={(e) => sf('w2Employees', e.target.value)} className={inp} />
              </div>
              <div>
                <Lbl>Number of 1099 contractors</Lbl>
                <input type="number" min="0" value={fields.contractors1099} onChange={(e) => sf('contractors1099', e.target.value)} className={inp} />
              </div>
            </div>
            <SubCard>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-muted mb-3">Payroll portal access</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div><Lbl>Login / username email</Lbl><input type="text" value={fields.payrollEmail} onChange={(e) => sf('payrollEmail', e.target.value)} className={inp} /></div>
                <div><Lbl>Password</Lbl><input type="text" value={fields.payrollPassword} onChange={(e) => sf('payrollPassword', e.target.value)} className={inp} /></div>
              </div>
            </SubCard>
            <div>
              <Lbl opt>Anything else you would like to share about your payroll setup?</Lbl>
              <textarea value={fields.payrollNotes} onChange={(e) => sf('payrollNotes', e.target.value)} rows={3} className={ta} />
            </div>
          </div>
        </SectionCard>
      )}

      {/* ── 8: 1099 (conditional) ── */}
      {show1099 && (
        <SectionCard badge="1099 Filings" title="1099 prep and filing">
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Lbl>Approximate number of contractors to file for</Lbl>
                <input type="number" min="0" value={fields.contractorCount} onChange={(e) => sf('contractorCount', e.target.value)} className={inp} />
              </div>
              <div>
                <Lbl>Do you have W-9s on file?</Lbl>
                <select value={fields.w9OnFile} onChange={(e) => sf('w9OnFile', e.target.value)} className={sel}>
                  <option value="">Select…</option>
                  {['Yes, all of them','Some of them','No'].map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            </div>
            <NotePill>
              We&apos;ll use your checking and savings account access (collected above) to review payments. Please ensure those are filled in.
            </NotePill>
            <div>
              <Lbl opt>Anything else you would like to share about your 1099 situation?</Lbl>
              <textarea value={fields.notes1099} onChange={(e) => sf('notes1099', e.target.value)} rows={3} className={ta} />
            </div>
          </div>
        </SectionCard>
      )}

      {/* ── 9: SYSTEMS THAT FEED YOUR BOOKS (conditional) ── */}
      {showOtherSystems && (
        <SectionCard
          badge="Third-Party Software"
          title="Other systems that feed your books"
          description="If your project software is also your accounting software, like Studio Designer or Design Manager, you already covered it above. Don't list it again here. This section is only for separate tools."
        >
          <div className="flex flex-col gap-4">
            <div>
              <Lbl req={!usesUsername} opt={usesUsername}>Apart from your accounting software, do you use other software that holds details about your transactions?</Lbl>
              {payrollAlsoSelected ? (
                <>
                  <Hint>{THIRD_PARTY_HINT}</Hint>
                  <Hint>Skip your payroll provider here. Since you indicated interest in payroll support, we collect payroll details in a separate section.</Hint>
                </>
              ) : (
                <Hint>Payroll providers count here too. {THIRD_PARTY_HINT}</Hint>
              )}
              <div className="flex flex-col gap-2 mt-2">
                {['Yes','No'].map((o) => (
                  <RadioPillRow
                    key={o}
                    value={o}
                    label={o}
                    selected={fields.hasOtherSystems === o}
                    onSelect={(v) => sf('hasOtherSystems', v)}
                  />
                ))}
              </div>
            </div>
            {fields.hasOtherSystems === 'Yes' && (
              <>
                {fields.otherSystems.map((sw, i) => (
                  <SubCard key={i}>
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-muted">
                        Software {i + 1}
                      </p>
                      {i > 0 && (
                        <button
                          type="button"
                          onClick={() => ra('otherSystems', i)}
                          className="text-[11px] font-semibold text-orange border border-orange rounded-full px-3 py-1 hover:bg-orange hover:text-white transition-colors"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                    <SoftwareBlock data={sw} onChange={(sub, val) => ua('otherSystems', i, sub, val)} />
                  </SubCard>
                ))}
                <AddBtn onClick={() => aa('otherSystems', SOFTWARE_T)}>Add another software</AddBtn>
                <div>
                  <Lbl opt>Anything else you would like to share?</Lbl>
                  <textarea value={fields.otherSystemsNotes} onChange={(e) => sf('otherSystemsNotes', e.target.value)} rows={3} className={ta} />
                </div>
              </>
            )}
          </div>
        </SectionCard>
      )}

      {/* ── 10: ADVISORY (conditional) ── */}
      {showAdvisory && (
        <SectionCard badge="Advisory" title="Accounting condition">
          <div className="flex flex-col gap-4">
            <div>
              <Lbl>Are all accounts complete and accurate (C&A) in your accounting software?</Lbl>
              <select value={fields.advisoryAccountsAccurate} onChange={(e) => sf('advisoryAccountsAccurate', e.target.value)} className={sel}>
                <option value="">Select…</option>
                {['Yes','No','Not sure, we\'ll need to review'].map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <Lbl opt>Anything else you would like to share about your financial data setup?</Lbl>
              <textarea value={fields.advisoryNotes} onChange={(e) => sf('advisoryNotes', e.target.value)} rows={3} className={ta} />
            </div>
          </div>
        </SectionCard>
      )}

      {/* ── 11: PROJECT PROFITABILITY (conditional) ── */}
      {showProjectProfit && (
        <SectionCard badge="Profitability" title="Project & product profitability">
          <div className="flex flex-col gap-4">
            <div>
              <Lbl>Where do you currently track project transactions?</Lbl>
              <select value={fields.projectTrackingLocation} onChange={(e) => sf('projectTrackingLocation', e.target.value)} className={sel}>
                <option value="">Select…</option>
                <option value="accounting">In my accounting software (by client, project, or class)</option>
                <option value="operational">In an operational software</option>
                <option value="both">Both</option>
                <option value="none">We don&apos;t track by project yet</option>
              </select>
            </div>
            {showProjectAccounting && (
              <div>
                <Lbl>How are projects organized?</Lbl>
                <select value={fields.projectOrganization} onChange={(e) => sf('projectOrganization', e.target.value)} className={sel}>
                  <option value="">Select…</option>
                  {['By client','By project','By client and project (nested)','By class or location','Mix of the above'].map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            )}
            {showProjectOpSW && (
              <div>
                <Lbl>Which operational software?</Lbl>
                <select value={fields.projectOpSoftware} onChange={(e) => sf('projectOpSoftware', e.target.value)} className={sel}>
                  <option value="">Select…</option>
                  {['Ivy','Materio','DesignFiles','Houzz Pro','Studio Designer','MyDoma','Other'].map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            )}
            <div>
              <Lbl opt>Anything else you would like to share about how you track profitability?</Lbl>
              <textarea value={fields.profitabilityNotes} onChange={(e) => sf('profitabilityNotes', e.target.value)} rows={3} className={ta} />
            </div>
          </div>
        </SectionCard>
      )}

      {/* ── 12: COACHING (conditional) ── */}
      {showCoaching && (
        <SectionCard badge="Coaching" title="Finance & accounting coaching">
          <div className="flex flex-col gap-4">
            <div>
              <Lbl>What goals do you want to focus on?</Lbl>
              <ListRows
                items={fields.coachingGoals}
                onChange={(v) => sf('coachingGoals', v)}
                placeholder="Describe the goal…"
              />
            </div>
            <AddBtn onClick={() => sf('coachingGoals', [...fields.coachingGoals, ''])}>Add another goal</AddBtn>
            <div>
              <Lbl opt>Anything else you would like to share?</Lbl>
              <textarea value={fields.coachingNotes} onChange={(e) => sf('coachingNotes', e.target.value)} rows={3} className={ta} />
            </div>
          </div>
        </SectionCard>
      )}

      {/* ── 13: SOFTWARE IMPLEMENTATION (conditional) ── */}
      {showSoftwareImpl && (
        <SectionCard badge="Implementation" title="Software discovery, selection & implementation">
          <div className="flex flex-col gap-4">
            <div>
              <Lbl opt>Any background you&apos;d like to share ahead of the call?</Lbl>
              <textarea value={fields.implementationBackground} onChange={(e) => sf('implementationBackground', e.target.value)} rows={3} className={ta} />
            </div>
            <Divider />
            <p className="text-[13px] font-semibold text-brown">Existing software access <span className="text-muted font-normal">(optional)</span></p>
            {fields.implementationSoftware.map((sw, i) => (
              <SubCard key={i}>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-muted">
                    Software {i + 1}
                  </p>
                  {i > 0 && (
                    <button
                      type="button"
                      onClick={() => ra('implementationSoftware', i)}
                      className="text-[11px] font-semibold text-orange border border-orange rounded-full px-3 py-1 hover:bg-orange hover:text-white transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <SoftwareBlock data={sw} onChange={(sub, val) => ua('implementationSoftware', i, sub, val)} />
              </SubCard>
            ))}
            <AddBtn onClick={() => aa('implementationSoftware', SOFTWARE_T)}>Add another software</AddBtn>
          </div>
        </SectionCard>
      )}

      {/* ── 14: WORKFLOW DESIGN (conditional) ── */}
      {showWorkflow && (
        <SectionCard
          badge="Workflow"
          title="Workflow & process design"
          description="List each workflow or process you need help with. Add as many rows as you need."
        >
          <div className="flex flex-col gap-4">
            <ListRows
              items={fields.workflows}
              onChange={(v) => sf('workflows', v)}
              placeholder="Describe the workflow…"
            />
            <AddBtn onClick={() => sf('workflows', [...fields.workflows, ''])}>Add another workflow</AddBtn>
            <div>
              <Lbl opt>Anything else you would like to share?</Lbl>
              <textarea value={fields.workflowNotes} onChange={(e) => sf('workflowNotes', e.target.value)} rows={3} className={ta} />
            </div>
          </div>
        </SectionCard>
      )}

      {/* ── 15: BUSINESS LAUNCH (conditional) ── */}
      {showBusinessLaunch && (
        <SectionCard
          badge="Launch Support"
          title="Business launch support"
          description="Check everything you need help with. We'll prioritize together on our call."
        >
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {LAUNCH_ITEMS.map((item) => (
                <LaunchCheckbox
                  key={item}
                  label={item}
                  checked={fields.launchItems.includes(item)}
                  onToggle={toggleLaunch}
                />
              ))}
            </div>
            <div>
              <Lbl opt>Anything else not listed above?</Lbl>
              <textarea value={fields.launchNotes} onChange={(e) => sf('launchNotes', e.target.value)} rows={3} className={ta} />
            </div>
          </div>
        </SectionCard>
      )}

      <ChapterDivider n={3} />

      {/* ── 17: SHARING FILES (always shown) ── */}
      <SectionCard
        badge="Sharing Files"
        title="Sharing documents with us"
        description="If your statements, tax returns or business documents live in a shared folder, share that folder with our team address. View access is enough unless we're organizing the files for you."
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 bg-cream rounded-lg border-[1.5px] border-orange/40 px-4 py-3">
            <span className="text-[12px] font-semibold tracking-[0.14em] uppercase text-muted">Share with</span>
            <span className="text-[15px]"><CopyEmail email={BOOKS_EMAIL} /></span>
            <span className="text-[12px] text-muted italic">Tap to copy</span>
          </div>
          <ul className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {SHARE_STEPS.map(({ where, how }) => (
              <li key={where} className="bg-[#F7F3EF] border border-[#E5DDD5] rounded-lg px-4 py-3">
                <p className="text-[13px] font-semibold text-brown mb-0.5">{where}</p>
                <p className="text-[12.5px] text-brown/70 leading-[1.55]">{how}</p>
              </li>
            ))}
          </ul>
          <Hint>Using something else? The same address works anywhere you can share a folder.</Hint>
        </div>
      </SectionCard>

      {/* ── 18: JUST FOR FUN ── */}
      <SectionCard
        badge="Just for Fun"
        title="A little about you"
        description="Totally optional, but we love getting to know the people behind the businesses we work with."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
          <ThemedBlock icon="cake" title="Your birthday" sub="Month and day. We love celebrating our people." accent="#CC4E00" tint="#FFF4EC">
            <Lbl opt>Birthday</Lbl>
            <input
              type="text"
              value={fields.birthday}
              onChange={(e) => sf('birthday', e.target.value)}
              placeholder="e.g. March 15"
              className={inp}
            />
          </ThemedBlock>
          <ThemedBlock icon="megaphone" title="Your socials" sub="So we can cheer you on publicly." accent="#B8860B" tint="#FFF9E0">
            <Lbl opt>Primary business social media</Lbl>
            <div className="grid grid-cols-1 gap-3">
              <div>
                <select
                  value={fields.socialPlatform}
                  onChange={(e) => { sf('socialPlatform', e.target.value); sf('socialHandle', '') }}
                  className={sel}
                >
                  <option value="">Select platform…</option>
                  {SOCIAL_PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              {fields.socialPlatform && (
                <div>
                  {PLATFORM_PREFIXES[fields.socialPlatform] ? (
                    <div className="flex items-center border border-[#D1C4B8] rounded-lg bg-white overflow-hidden transition-colors focus-within:border-orange">
                      <span className="pl-3 pr-1 text-[14px] text-muted select-none">{PLATFORM_PREFIXES[fields.socialPlatform]}</span>
                      <input
                        type="text"
                        value={fields.socialHandle}
                        onChange={(e) => sf('socialHandle', e.target.value.replace(/^[@/]+/, ''))}
                        placeholder={PLATFORM_PLACEHOLDERS[fields.socialPlatform] || 'yourhandle'}
                        className="flex-1 bg-transparent py-2.5 pr-3 text-[14px] text-brown outline-none placeholder:text-[#C4A98A]"
                      />
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={fields.socialHandle}
                      onChange={(e) => sf('socialHandle', e.target.value)}
                      placeholder={PLATFORM_PLACEHOLDERS[fields.socialPlatform] || 'Channel name or URL'}
                      className={inp}
                    />
                  )}
                </div>
              )}
            </div>
          </ThemedBlock>
        </div>
      </SectionCard>

      {/* ── 19: FINAL NOTES ── */}
      <SectionCard
        badge="Final Thoughts"
        title="Anything else we should know?"
        description="This is your space. If we already covered the highlights on our discovery call, there’s no need to add anything here. Otherwise, share whatever would help before your onboarding call."
      >
        <ThemedBlock icon="chat" title="Your space" sub="Optional." accent="#3B1E08" tint="#F5EBD8">
          <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-muted mb-2">Some things clients share</p>
          <ul className="flex flex-wrap gap-2 mb-3 list-none p-0 m-0">
            {['A deadline coming up', 'What keeps you up at night', 'How you like to communicate', 'Anything that went sideways before'].map((t) => (
              <li key={t} className="text-[12px] text-brown/80 bg-[#FBF8F5] border border-[#E5DDD5] rounded-full px-3 py-1">{t}</li>
            ))}
          </ul>
          <textarea
            value={fields.finalNotes}
            onChange={(e) => sf('finalNotes', e.target.value)}
            rows={5}
            placeholder="Write as much or as little as you like."
            className={ta}
          />
        </ThemedBlock>
      </SectionCard>

      {/* ── 20: CLOSING CARD ── */}
      <div className="bg-brown rounded-xl p-8 text-center">
        <h2 className="font-serif font-bold text-cream text-[22px] leading-[1.25] mb-8">
          That&apos;s everything we need to get started!
        </h2>
        <div className="flex flex-col items-center gap-3">
          {/* Same in-place confirmation as the site's other forms. */}
          <MorphButton
            type="button"
            onClick={handleSubmit}
            state={submitted ? 'done' : loading ? 'loading' : 'idle'}
            idleLabel="Submit"
            loadingLabel="Sending..."
            doneLabel="Sent"
            className="w-full sm:w-auto sm:min-w-[220px] min-h-[48px] inline-flex items-center justify-center gap-2 bg-white text-orange border border-orange text-[15px] font-semibold px-8 py-3.5 rounded-lg transition-colors duration-150 hover:bg-orange hover:text-white disabled:hover:bg-white disabled:hover:text-orange"
          />
          {loading && (
            <p className="text-[13px] leading-[1.7] max-w-[360px]" style={{ color: 'rgba(253,246,236,0.65)' }}>
              Almost there! Don&apos;t close or refresh this page.
            </p>
          )}
          {submitError && (
            <p className="text-[13px] text-red-400 leading-[1.6] max-w-[400px]">{submitError}</p>
          )}
        </div>
      </div>

      {showDialog && <SubmittedDialog onClose={() => { window.location.href = 'https://www.canopycreativeco.com/' }} />}

    </div>
  )
}
