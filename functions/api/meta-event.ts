interface MetaEnv {
  META_PIXEL_ID?: string
  META_CAPI_TOKEN?: string
}

interface MetaEventRequest {
  event_name?: string
  event_id?: string
  event_source_url?: string
  fbp?: string
  fbc?: string
}

interface PagesRequestContext {
  request: Request
  env: MetaEnv
}

export async function onRequestPost({ request, env }: PagesRequestContext): Promise<Response> {
  if (!env.META_PIXEL_ID || !env.META_CAPI_TOKEN) return new Response(null, { status: 204 })
  if (!request.headers.get('content-type')?.includes('application/json')) return new Response(null, { status: 415 })

  const origin = request.headers.get('origin')
  const requestOrigin = new URL(request.url).origin
  if (origin && origin !== requestOrigin) return new Response(null, { status: 403 })

  let input: MetaEventRequest
  try {
    input = await request.json() as MetaEventRequest
  } catch {
    return new Response(null, { status: 400 })
  }

  let eventSourceUrl: URL
  try {
    if (!input.event_source_url) return new Response(null, { status: 400 })
    eventSourceUrl = new URL(input.event_source_url)
  } catch {
    return new Response(null, { status: 400 })
  }
  if (
    input.event_name !== 'PageView' ||
    !input.event_id || input.event_id.length > 128 ||
    eventSourceUrl.origin !== requestOrigin
  ) return new Response(null, { status: 400 })

  const userData: Record<string, string> = {}
  const clientIp = request.headers.get('cf-connecting-ip')
  const userAgent = request.headers.get('user-agent')
  if (clientIp) userData.client_ip_address = clientIp
  if (userAgent) userData.client_user_agent = userAgent
  if (input.fbp && input.fbp.length <= 255) userData.fbp = input.fbp
  if (input.fbc && input.fbc.length <= 255) userData.fbc = input.fbc

  const form = new URLSearchParams({
    access_token: env.META_CAPI_TOKEN,
    data: JSON.stringify([{
      event_name: 'PageView',
      event_time: Math.floor(Date.now() / 1000),
      event_id: input.event_id,
      action_source: 'website',
      event_source_url: eventSourceUrl.href,
      user_data: userData,
    }]),
  })

  const response = await fetch(`https://graph.facebook.com/v25.0/${env.META_PIXEL_ID}/events`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: form,
  })

  return new Response(null, { status: response.ok ? 204 : 502 })
}

