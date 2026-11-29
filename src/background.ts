const ALLOWED_PREFIXES = [
  'https://rate.bot.com.tw/',
  'https://cpx.cbc.gov.tw/',
  'https://open.er-api.com/',
]

interface FetchTextRequest {
  type: 'FETCH_TEXT'
  url: string
}

interface FetchTextResponse {
  ok: boolean
  status?: number
  text?: string
  contentDisposition?: string | null
  error?: string
}

function isAllowedUrl(url: string): boolean {
  return ALLOWED_PREFIXES.some((prefix) => url.startsWith(prefix))
}

chrome.runtime.onMessage.addListener(
  (
    message: FetchTextRequest,
    _sender,
    sendResponse: (response: FetchTextResponse) => void
  ) => {
    if (!message || message.type !== 'FETCH_TEXT' || typeof message.url !== 'string') {
      return false
    }

    if (!isAllowedUrl(message.url)) {
      sendResponse({ ok: false, error: '不允許存取此網址' })
      return false
    }

    fetch(message.url, {
      method: 'GET',
      credentials: 'omit',
      cache: 'no-store',
    })
      .then(async (response) => {
        const text = await response.text()
        sendResponse({
          ok: response.ok,
          status: response.status,
          text,
          contentDisposition: response.headers.get('content-disposition'),
          error: response.ok ? undefined : `HTTP ${response.status}`,
        })
      })
      .catch((err: unknown) => {
        sendResponse({
          ok: false,
          error: err instanceof Error ? err.message : '背景抓取資料失敗',
        })
      })

    return true
  }
)
