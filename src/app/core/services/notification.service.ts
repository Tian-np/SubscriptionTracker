import { inject, Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

import { SubbyService } from './subby.service';
import { SubscriptionStore } from '../stores/subscription.store';
import { formatCurrency } from '../utils/currency.util';
import { PushNotificationService } from './push-notification.service';

const SHOWN_TAGS_KEY = 'subtracker_shown_tags';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly messageService = inject(MessageService);
  private readonly pushService = inject(PushNotificationService);
  private readonly store = inject(SubscriptionStore);
  private readonly subby = inject(SubbyService);

  private readonly shownTags = new Set<string>();

  init(): void {
    this.loadShownTags();
    this.pushService.init();

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        this.checkBillingReminders();
      }
    });
  }

  checkBillingReminders(): void {
    const reminders = this.store.billingReminders();
    const base = this.store.baseCurrency();

    let subbyNotified = false;

    for (const item of reminders) {
      const { subscription, daysUntil, amountInBaseCurrency } = item;
      const amount = formatCurrency(amountInBaseCurrency, base);
      const dayLabel = daysUntil === 0 ? 'วันนี้' : daysUntil === 1 ? 'พรุ่งนี้' : `อีก ${daysUntil} วัน`;
      const tag = `billing|${subscription.id}|${subscription.nextBillingDate}`;

      if (this.shownTags.has(tag)) continue;
      this.shownTags.add(tag);
      this.saveShownTags();

      const title = `แจ้งเตือน: ${subscription.name}`;
      const detail = `ตัดบัตร${dayLabel} — ${amount}`;

      if (!subbyNotified) {
        this.subby.react('billing_alert', `${subscription.name} ตัดบัตร${dayLabel}! 💳`);
        subbyNotified = true;
      }

      this.messageService.add({
        severity: daysUntil <= 1 ? 'warn' : 'info',
        summary: title,
        detail,
        life: 8000,
        sticky: daysUntil <= 1,
      });

      this.pushService.showLocalNotification(title, detail, tag, daysUntil <= 1);
    }
  }

  private loadShownTags(): void {
    try {
      const raw = localStorage.getItem(SHOWN_TAGS_KEY);
      if (!raw) return;

      const tags = JSON.parse(raw) as string[];
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      for (const tag of tags) {
        const parts = tag.split('|');
        const billingDate = parts[2];
        if (!billingDate) continue;
        const target = new Date(`${billingDate}T00:00:00`);
        if (!Number.isNaN(target.getTime()) && target.getTime() >= today.getTime() - 60 * 86400000) {
          this.shownTags.add(tag);
        }
      }
    } catch {
      localStorage.removeItem(SHOWN_TAGS_KEY);
    }
  }

  private saveShownTags(): void {
    localStorage.setItem(SHOWN_TAGS_KEY, JSON.stringify([...this.shownTags]));
  }
}
