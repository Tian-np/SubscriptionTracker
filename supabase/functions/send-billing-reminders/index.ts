import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import webpush from 'npm:web-push@3.6.7';

type BillingCycle = 'monthly' | 'yearly' | 'weekly';

interface SubscriptionRow {
  id: string;
  user_id: string;
  name: string;
  amount: number;
  currency: string;
  billing_cycle: BillingCycle;
  next_billing_date: string;
  status: string;
  remind_days_before: number;
}

interface PushRow {
  id: string;
  user_id: string;
  endpoint: string;
  keys: { p256dh: string; auth: string };
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type, x-cron-secret',
};

function todayInBangkok(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Bangkok' }).format(new Date());
}

function daysUntil(dateStr: string): number {
  const today = new Date(`${todayInBangkok()}T00:00:00`);
  const target = new Date(`${dateStr}T00:00:00`);
  return Math.ceil((target.getTime() - today.getTime()) / 86400000);
}

function advanceBillingDate(dateStr: string, cycle: BillingCycle): string {
  const date = new Date(`${dateStr}T00:00:00`);
  switch (cycle) {
    case 'monthly':
      date.setMonth(date.getMonth() + 1);
      break;
    case 'yearly':
      date.setFullYear(date.getFullYear() + 1);
      break;
    case 'weekly':
      date.setDate(date.getDate() + 7);
      break;
  }
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function advanceBillingDateUntilFuture(dateStr: string, cycle: BillingCycle): string {
  let current = dateStr;
  let guard = 0;
  while (daysUntil(current) < 0 && guard < 120) {
    current = advanceBillingDate(current, cycle);
    guard++;
  }
  return current;
}

function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency,
    minimumFractionDigits: currency === 'JPY' ? 0 : 2,
    maximumFractionDigits: currency === 'JPY' ? 0 : 2,
  }).format(amount);
}

function dayLabel(days: number): string {
  if (days === 0) return 'วันนี้';
  if (days === 1) return 'พรุ่งนี้';
  return `อีก ${days} วัน`;
}

Deno.serve(async (req) => {
  try {
    if (req.method === 'OPTIONS') {
      return new Response('ok', { headers: corsHeaders });
    }

    const cronSecret = Deno.env.get('CRON_SECRET');
    const providedSecret = req.headers.get('x-cron-secret');
    if (!cronSecret || providedSecret !== cronSecret) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const vapidPublicKey = Deno.env.get('VAPID_PUBLIC_KEY');
    const vapidPrivateKey = Deno.env.get('VAPID_PRIVATE_KEY');
    const vapidSubject = Deno.env.get('VAPID_SUBJECT') ?? 'mailto:admin@subtracker.app';

    if (!vapidPublicKey || !vapidPrivateKey) {
      return new Response(JSON.stringify({ error: 'VAPID keys not configured' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    try {
      webpush.setVapidDetails(vapidSubject, vapidPublicKey, vapidPrivateKey);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Invalid VAPID keys';
      return new Response(JSON.stringify({ error: `VAPID setup failed: ${message}` }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

  const supabase = createClient(supabaseUrl, serviceRoleKey);
  const today = todayInBangkok();

  const { data: subscriptions, error: subError } = await supabase
    .from('subscriptions')
    .select('id, user_id, name, amount, currency, billing_cycle, next_billing_date, status, remind_days_before')
    .eq('status', 'active');

  if (subError) {
    return new Response(JSON.stringify({ error: subError.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  let advanced = 0;
  let sent = 0;
  let skipped = 0;
  const expiredEndpoints: string[] = [];

  for (const sub of (subscriptions ?? []) as SubscriptionRow[]) {
    if (daysUntil(sub.next_billing_date) < 0) {
      const nextDate = advanceBillingDateUntilFuture(sub.next_billing_date, sub.billing_cycle);
      const { error } = await supabase
        .from('subscriptions')
        .update({ next_billing_date: nextDate })
        .eq('id', sub.id);
      if (!error) {
        sub.next_billing_date = nextDate;
        advanced++;
      }
    }

    const days = daysUntil(sub.next_billing_date);
    if (days < 0 || days > sub.remind_days_before) {
      continue;
    }

    const { data: existing } = await supabase
      .from('notification_sent')
      .select('id')
      .eq('subscription_id', sub.id)
      .eq('billing_date', sub.next_billing_date)
      .eq('sent_on', today)
      .maybeSingle();

    if (existing) {
      skipped++;
      continue;
    }

    const { data: pushSubs } = await supabase
      .from('push_subscriptions')
      .select('id, user_id, endpoint, keys')
      .eq('user_id', sub.user_id);

    if (!pushSubs?.length) {
      skipped++;
      continue;
    }

    const title = `แจ้งเตือน: ${sub.name}`;
    const body = `ตัดบัตร${dayLabel(days)} — ${formatCurrency(Number(sub.amount), sub.currency)}`;
    const tag = `billing|${sub.id}|${sub.next_billing_date}`;
    const payload = JSON.stringify({
      title,
      body,
      tag,
      requireInteraction: days <= 1,
      data: { url: '/' },
    });

    let delivered = false;

    for (const push of pushSubs as PushRow[]) {
      try {
        await webpush.sendNotification(
          {
            endpoint: push.endpoint,
            keys: push.keys,
          },
          payload,
        );
        delivered = true;
      } catch (err) {
        const statusCode = (err as { statusCode?: number }).statusCode;
        if (statusCode === 404 || statusCode === 410) {
          expiredEndpoints.push(push.endpoint);
        }
      }
    }

    if (delivered) {
      await supabase.from('notification_sent').insert({
        user_id: sub.user_id,
        subscription_id: sub.id,
        billing_date: sub.next_billing_date,
        sent_on: today,
      });
      sent++;
    } else {
      skipped++;
    }
  }

  if (expiredEndpoints.length > 0) {
    await supabase.from('push_subscriptions').delete().in('endpoint', expiredEndpoints);
  }

  return new Response(
    JSON.stringify({ ok: true, today, advanced, sent, skipped, removedPush: expiredEndpoints.length }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
  );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
