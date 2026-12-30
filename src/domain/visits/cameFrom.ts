/** Who sends people here, by the end of their address. The first that fits is the one, so a narrower one stands first. */
const SENDERS = [
  ['gemini.google.com', 'Gemini'],
  ['bard.google.com', 'Gemini'],
  // The search app of Android says its own name in the place of an address.
  ['com.google.android.googlequicksearchbox', 'Google'],
  ['chatgpt.com', 'ChatGPT'],
  ['chat.openai.com', 'ChatGPT'],
  ['claude.ai', 'Claude'],
  ['perplexity.ai', 'Perplexity'],
  ['copilot.microsoft.com', 'Copilot'],
  ['bing.com', 'Bing'],
  ['duckduckgo.com', 'DuckDuckGo'],
  ['search.brave.com', 'Brave'],
  ['ecosia.org', 'Ecosia'],
  ['startpage.com', 'Startpage'],
  ['kagi.com', 'Kagi'],
  ['qwant.com', 'Qwant'],
  ['github.com', 'GitHub'],
  ['webbertakken.github.io', 'GitHub'],
  ['reddit.com', 'Reddit'],
  ['news.ycombinator.com', 'Hacker News'],
  ['stackoverflow.com', 'Stack Overflow'],
  ['linkedin.com', 'LinkedIn'],
  ['lnkd.in', 'LinkedIn'],
  ['t.co', 'X'],
  ['x.com', 'X'],
  ['twitter.com', 'X'],
  ['facebook.com', 'Facebook'],
  ['instagram.com', 'Instagram'],
  ['youtube.com', 'YouTube'],
  ['discord.com', 'Discord'],
  ['twitch.tv', 'Twitch'],
  ['minis.gg', 'Minis'],
  ['docs.nu', 'docs.nu'],
  ['game.ci', 'GameCI'],
] as const

/** Search engines that have an address in each country. */
const EVERYWHERE = [
  [/(^|\.)google\.[a-z.]{2,6}$/, 'Google'],
  [/(^|\.)yahoo\.[a-z.]{2,6}$/, 'Yahoo'],
  [/(^|\.)yandex\.[a-z.]{2,6}$/, 'Yandex'],
] as const

const ANOTHER = 'Another site'
/** Typed, kept, opened from an app or a mail, or from a site that does not say who it is. */
export const STRAIGHT = 'No site that says so'

export type Sender =
  | (typeof SENDERS)[number][1]
  | (typeof EVERYWHERE)[number][1]
  | typeof ANOTHER
  | typeof STRAIGHT

/** Every answer that there is, so that no address of anybody is ever told. */
export const senders: readonly Sender[] = [
  ...new Set<Sender>([
    ...EVERYWHERE.map(([, name]) => name),
    ...SENDERS.map(([, name]) => name),
    ANOTHER,
    STRAIGHT,
  ]),
]

const hostOf = (address: string): string | undefined => {
  try {
    return new URL(address).hostname
  } catch {
    return undefined
  }
}

/** Who sent somebody here, by what the browser says of the page before. Null when that was one of ours. */
export const senderOf = (referrer: string, own: string): Sender | null => {
  const host = hostOf(referrer)
  if (host === undefined) return STRAIGHT
  if (host === own) return null
  return (
    SENDERS.find(([end]) => host === end || host.endsWith(`.${end}`))?.[1] ??
    EVERYWHERE.find(([address]) => address.test(host))?.[1] ??
    ANOTHER
  )
}
