export const dynamic = 'force-dynamic';

interface SheetWishRow {
  id?: number | string;
  timestamp?: string;
  name?: string;
  attending?: string | boolean;
  guests?: number | string;
  wishes?: string;
}

interface ScriptResponse<T = unknown> {
  status?: string;
  message?: string;
  data?: T;
}

function getScriptUrl(): string | null {
  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  if (!scriptUrl || scriptUrl.includes('KODE_PANJANG_ANDA')) {
    return null;
  }
  return scriptUrl;
}

async function fetchAppsScript<T = unknown>(
  scriptUrl: string,
  init: RequestInit
): Promise<{ ok: boolean; status: number; data: ScriptResponse<T> }> {
  const execFetch = () =>
    fetch(scriptUrl, {
      ...init,
      redirect: 'follow',
      cache: 'no-store',
    });

  let response = await execFetch();
  let text = await response.text();

  // Retry once on transient HTML/5xx response from Google Apps Script
  if (!response.ok || text.trim().startsWith('<')) {
    await new Promise((r) => setTimeout(r, 500));
    response = await execFetch();
    text = await response.text();
  }

  let result: ScriptResponse<T>;
  try {
    result = JSON.parse(text) as ScriptResponse<T>;
  } catch {
    return {
      ok: false,
      status: 502,
      data: {
        status: 'error',
        message:
          'Respon Google Apps Script tidak valid. Pastikan akses Web App di-set ke "Anyone" (Siapa saja) dan deployment sudah diperbarui.',
      },
    };
  }

  if (!response.ok || result.status === 'error') {
    return {
      ok: false,
      status: 502,
      data: {
        status: 'error',
        message: result.message || 'Gagal berkomunikasi dengan Google Sheet',
      },
    };
  }

  return { ok: true, status: 200, data: result };
}

export async function GET() {
  const scriptUrl = getScriptUrl();
  if (!scriptUrl) {
    return Response.json(
      {
        status: 'error',
        message: 'GOOGLE_SCRIPT_URL belum dikonfigurasi di .env.local',
        data: [],
      },
      { status: 500 }
    );
  }

  try {
    const res = await fetchAppsScript<SheetWishRow[]>(scriptUrl, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) {
      return Response.json(
        { status: 'error', message: res.data.message, data: [] },
        { status: res.status }
      );
    }

    const rows = Array.isArray(res.data.data) ? res.data.data : [];
    const entries = rows
      .filter((row) => String(row.name || '').trim() || String(row.wishes || '').trim())
      .map((row, idx) => {
        const isAttending =
          row.attending === true ||
          String(row.attending || '').trim().toLowerCase() === 'hadir';
        const parsedGuests =
          typeof row.guests === 'number'
            ? row.guests
            : parseInt(String(row.guests || ''), 10) || 1;
        const rawWishes = String(row.wishes || '').trim();

        return {
          id: String(row.id ?? idx + 1),
          guestName: String(row.name || 'Anonim').trim(),
          attending: isAttending,
          guestCount: isAttending ? parsedGuests : 0,
          wishes: rawWishes === '-' ? '' : rawWishes,
          submittedAt: String(row.timestamp || ''),
        };
      });

    return Response.json({ status: 'success', data: entries });
  } catch (error) {
    return Response.json(
      {
        status: 'error',
        message: error instanceof Error ? error.message : 'Terjadi kesalahan jaringan',
        data: [],
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const scriptUrl = getScriptUrl();
  if (!scriptUrl) {
    return Response.json(
      {
        status: 'error',
        message: 'GOOGLE_SCRIPT_URL belum dikonfigurasi di .env.local',
      },
      { status: 500 }
    );
  }

  let body: {
    name?: string;
    attending?: string;
    guests?: number | string;
    wishes?: string;
  };

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { status: 'error', message: 'Invalid JSON payload' },
      { status: 400 }
    );
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  if (!name) {
    return Response.json(
      { status: 'error', message: 'Nama tamu wajib diisi' },
      { status: 400 }
    );
  }

  try {
    const payload = JSON.stringify({
      name,
      attending: body.attending || 'Hadir',
      guests: body.guests ?? 1,
      wishes: typeof body.wishes === 'string' && body.wishes.trim() ? body.wishes.trim() : '-',
    });

    const res = await fetchAppsScript(scriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: payload,
    });

    if (!res.ok) {
      return Response.json(
        { status: 'error', message: res.data.message },
        { status: res.status }
      );
    }

    return Response.json({
      status: 'success',
      message: res.data.message || 'RSVP berhasil disimpan',
    });
  } catch (error) {
    return Response.json(
      {
        status: 'error',
        message: error instanceof Error ? error.message : 'Terjadi kesalahan jaringan',
      },
      { status: 500 }
    );
  }
}
