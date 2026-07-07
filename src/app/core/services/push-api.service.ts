import { inject, Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';

import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api.model';
import { RegisterPushDto } from '../models/push.model';
import { ApiService } from './api.service';
import { SupabasePushService } from './supabase-push.service';

const STORAGE_KEY = 'subtracker_push_subscription';

@Injectable({ providedIn: 'root' })
export class PushApiService {
  private readonly api = inject(ApiService);
  private readonly supabasePush = inject(SupabasePushService);

  register(dto: RegisterPushDto): Observable<void> {
    if (environment.useSupabase) {
      return this.supabasePush.register(dto);
    }
    if (environment.useMockApi) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dto));
      return of(void 0);
    }
    return this.api
      .post<ApiResponse<void>>('/push/subscribe', dto)
      .pipe(map(() => void 0));
  }

  unregister(endpoint: string): Observable<void> {
    if (environment.useSupabase) {
      return this.supabasePush.unregister(endpoint);
    }
    if (environment.useMockApi) {
      localStorage.removeItem(STORAGE_KEY);
      return of(void 0);
    }
    return this.api
      .post<ApiResponse<void>>('/push/unsubscribe', { endpoint })
      .pipe(map(() => void 0));
  }

  isRegistered(): boolean {
    if (environment.useSupabase) {
      return this.supabasePush.isRegistered();
    }
    return !!localStorage.getItem(STORAGE_KEY);
  }

  getStoredEndpoint(): string | null {
    if (environment.useSupabase) {
      return this.supabasePush.getStoredEndpoint();
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
      const dto = JSON.parse(raw) as RegisterPushDto;
      return dto.subscription.endpoint;
    } catch {
      return null;
    }
  }
}
