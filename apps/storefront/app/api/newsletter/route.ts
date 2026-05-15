import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; source?: string };
    const email = (body.email ?? '').trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'E-mail inválido.' }, { status: 400 });
    }

    // TODO: integrar com Resend Audiences ou MailerLite assim que API key for configurada.
    // Por enquanto apenas registra no log do servidor para o Bruno acompanhar manualmente.
    console.log('[newsletter signup]', { email, source: body.source ?? 'unknown' });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Falha ao processar.' }, { status: 500 });
  }
}
