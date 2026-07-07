import { BillingCycle } from '../models/subscription.model';
import { daysUntil } from './currency.util';
import { toLocalDateString } from './date.util';

export function advanceBillingDate(dateStr: string, cycle: BillingCycle): string {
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

  return toLocalDateString(date);
}

/** เลื่อนวันตัดบัตรไปรอบถัดไปจนกว่าจะอยู่ในอนาคต (หรือวันนี้) */
export function advanceBillingDateUntilFuture(dateStr: string, cycle: BillingCycle): string {
  let current = dateStr;
  let guard = 0;

  while (daysUntil(current) < 0 && guard < 120) {
    current = advanceBillingDate(current, cycle);
    guard++;
  }

  return current;
}
