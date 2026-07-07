import { inject, Injectable } from '@angular/core';
import { from, map, Observable, throwError } from 'rxjs';

import { RegisterPushDto } from '../models/push.model';
import { SupabaseAuthService } from './supabase-auth.service';
import { SupabaseService } from './supabase.service';

const ENDPOINT_KEY = 'subtracker_push_endpoint';

@Injectable({ providedIn: 'root' })
export class SupabasePushService {
  private readonly supabase = inject(SupabaseService);
  private readonly auth = inject(SupabaseAuthService);

  register(dto: RegisterPushDto): Observable<void> {
    const userId = this.auth.user()?.id;
    if (!this.supabase.client || !userId) {
      return throwError(() => new Error('Not authenticated'));
    }

    return from(
      this.supabase.client.from('push_subscriptions').upsert(
        {
          user_id: userId,
          endpoint: dto.subscription.endpoint,
          keys: dto.subscription.keys,
          device_info: dto.deviceInfo ?? null,
        },
        { onConflict: 'endpoint' },
      ),
    ).pipe(
      map(({ error }) => {
        if (error) throw new Error(error.message);
        localStorage.setItem(ENDPOINT_KEY, dto.subscription.endpoint);
      }),
    );
  }

  unregister(endpoint: string): Observable<void> {
    const userId = this.auth.user()?.id;
    if (!this.supabase.client || !userId) {
      return throwError(() => new Error('Not authenticated'));
    }

    return from(
      this.supabase.client
        .from('push_subscriptions')
        .delete()
        .eq('user_id', userId)
        .eq('endpoint', endpoint),
    ).pipe(
      map(({ error }) => {
        if (error) throw new Error(error.message);
        localStorage.removeItem(ENDPOINT_KEY);
      }),
    );
  }

  isRegistered(): boolean {
    return !!localStorage.getItem(ENDPOINT_KEY);
  }

  getStoredEndpoint(): string | null {
    return localStorage.getItem(ENDPOINT_KEY);
  }
}
