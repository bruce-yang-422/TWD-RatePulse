export interface ExtensionFetchResult {
  ok: boolean
  status: number
  text: string
  contentDisposition: string | null
  error?: string
}

interface BgResponse {
  ok: boolean
  status?: number
  text?: string
  contentDisposition?: string | null
  error?: string
}

/**
 * 透過 Manifest V3 Background Service Worker 代理抓取外部公開資料（符合 host_permissions 跨來源規則）；
 * 若於非擴充功能環境（例如本機 Vite 預覽）則自動退回一般 fetch。
 */
export async function extensionFetchText(url: string): Promise<ExtensionFetchResult> {
  if (typeof chrome !== 'undefined' && chrome.runtime?.sendMessage) {
    const response = await new Promise<BgResponse>((resolve, reject) => {
      chrome.runtime.sendMessage({ type: 'FETCH_TEXT', url }, (res: BgResponse | undefined) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message))
          return
        }
        if (!res) {
          reject(new Error('背景服務未回應，請於 chrome://extensions/ 重新載入擴充功能'))
          return
        }
        resolve(res)
      })
    })

    return {
      ok: Boolean(response.ok),
      status: response.status ?? 0,
      text: response.text ?? '',
      contentDisposition: response.contentDisposition ?? null,
      error: response.error,
    }
  }

  const res = await fetch(url, {
    method: 'GET',
    credentials: 'omit',
    cache: 'no-store',
  })
  return {
    ok: res.ok,
    status: res.status,
    text: await res.text(),
    contentDisposition: res.headers.get('content-disposition'),
    error: res.ok ? undefined : `HTTP ${res.status}`,
  }
}
