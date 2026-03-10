"use client";

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

export function useTelegramAuth() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<TelegramUser | null>(null);

  useEffect(() => {
    async function authenticate() {
      if (typeof window === 'undefined') return;

      try {
        const WebApp = (await import('@twa-dev/sdk')).default;
        
        const initData = WebApp.initData;
        if (!initData) {
          setError('ACCESS_DENIED');
          setIsLoading(false);
          return;
        }

        WebApp.ready();
        WebApp.expand();

        if (WebApp.initDataUnsafe?.user) {
          setUser(WebApp.initDataUnsafe.user as TelegramUser);
        }

        const supabaseUrl = 'https://zdkojggnpujpmscxswoe.supabase.co';
        const response = await fetch(`${supabaseUrl}/functions/v1/dynamic-responder`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ initData: WebApp.initData }),
        });

        if (!response.ok) {
          throw new Error('Failed to authenticate with Telegram');
        }

        const { access_token, refresh_token } = await response.json();

        if (access_token && refresh_token) {
          const { error: sessionError } = await supabase.auth.setSession({
            access_token,
            refresh_token,
          });

          if (sessionError) throw sessionError;
        }

        setIsAuthenticated(true);
      } catch (err: any) {
        console.error('Telegram auth error:', err);
        setError(err.message || 'An unknown error occurred');
      } finally {
        setIsLoading(false);
      }
    }

    authenticate();
  }, []);

  return { isLoading, isAuthenticated, error, user };
}
