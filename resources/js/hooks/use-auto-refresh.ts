import { router, usePage } from '@inertiajs/react';
import { useEffect } from 'react';

/**
 * Pages where a background reload must NOT run: a silent refresh here could
 * wipe data the user is actively entering. Matches create / edit / settings
 * routes (e.g. /transactions/create, /expenses/42/edit, /settings).
 */
const SKIP_PATH_PATTERNS = [/\/create\/?$/, /\/edit\/?$/, /^\/settings\/?$/];

interface UseAutoRefreshOptions {
    /** Poll interval (ms) while the tab is visible. Set to 0 to disable polling. */
    intervalMs?: number;
    /** Also refresh the moment the browser tab/window regains focus. */
    refreshOnFocus?: boolean;
}

/**
 * Keeps the current page's data live. Re-fetches the Inertia props for the
 * page in the background (no full reload, scroll + local state preserved) so
 * any change — a new transaction, expense, etc., made here or in another
 * tab/device — shows up automatically without hitting refresh.
 *
 * Meant to be called once in the shared layout so it covers every page.
 */
export function useAutoRefresh({
    intervalMs = 10000,
    refreshOnFocus = true,
}: UseAutoRefreshOptions = {}) {
    const { url } = usePage();
    const path = url.split('?')[0];
    const shouldSkip = SKIP_PATH_PATTERNS.some((pattern) => pattern.test(path));

    useEffect(() => {
        if (shouldSkip) {
            return;
        }

        let lastReload = 0;
        const reload = () => {
            // Only when the tab is actually on screen, and never twice in a
            // quick burst (focus + visibilitychange can fire together).
            if (document.visibilityState !== 'visible') {
                return;
            }

            const now = Date.now();

            if (now - lastReload < 1000) {
                return;
            }

            lastReload = now;
            // reload() re-fetches the current page's props in the background and
            // preserves scroll + local component state by default.
            router.reload();
        };

        const onVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                reload();
            }
        };

        let intervalId: number | undefined;

        if (intervalMs > 0) {
            intervalId = window.setInterval(reload, intervalMs);
        }

        if (refreshOnFocus) {
            window.addEventListener('focus', reload);
            document.addEventListener('visibilitychange', onVisibilityChange);
        }

        return () => {
            if (intervalId) {
                window.clearInterval(intervalId);
            }

            if (refreshOnFocus) {
                window.removeEventListener('focus', reload);
                document.removeEventListener('visibilitychange', onVisibilityChange);
            }
        };
    }, [shouldSkip, intervalMs, refreshOnFocus]);
}
