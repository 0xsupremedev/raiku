const REALTIME_MODE = (process.env.NEXT_PUBLIC_REALTIME_MODE || 'mock').toLowerCase()

const defaultHttpEndpoint = 'https://api.mainnet-beta.solana.com'
const defaultWsEndpoint = 'wss://api.mainnet-beta.solana.com'

const solanaHttp = process.env.NEXT_PUBLIC_SOLANA_RPC_URL || defaultHttpEndpoint
const solanaWs =
  process.env.NEXT_PUBLIC_SOLANA_RPC_WS_URL ||
  solanaHttp.replace('https://', 'wss://').replace('http://', 'ws://') ||
  defaultWsEndpoint

const solanaHttpList =
  process.env.NEXT_PUBLIC_SOLANA_RPC_URLS?.split(',').map((url) => url.trim()).filter(Boolean) ??
  [solanaHttp]

export const REALTIME_CONFIG = {
  mode: REALTIME_MODE,
  isLive: REALTIME_MODE === 'live',
  solanaHttp,
  solanaWs,
  solanaHttpList,
  raikuApiUrl: process.env.NEXT_PUBLIC_RAIKU_API_URL || 'https://api.raiku.dev',
  raikuWsUrl: process.env.NEXT_PUBLIC_RAIKU_WS_URL || '',
}

export const IS_LIVE_REALTIME = REALTIME_CONFIG.isLive
export const SOLANA_RPC_HTTP_URL = REALTIME_CONFIG.solanaHttp
export const SOLANA_RPC_WS_URL = REALTIME_CONFIG.solanaWs
export const SOLANA_RPC_HTTP_URLS = REALTIME_CONFIG.solanaHttpList
export const HAS_RAIKU_FEEDS = REALTIME_CONFIG.isLive && !!REALTIME_CONFIG.raikuWsUrl
export const RAIKU_API_URL = REALTIME_CONFIG.raikuApiUrl
export const RAIKU_WS_URL = REALTIME_CONFIG.raikuWsUrl

