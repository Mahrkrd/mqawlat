import { router, usePage } from '@inertiajs/react';
import { useEffect, useRef } from 'react';

type FilterValue = string | number | null | undefined;

function normalizeFilters(filters: Record<string, FilterValue>) {
    return Object.fromEntries(
        Object.entries(filters).filter(([, value]) => value !== '' && value != null),
    );
}

export function useAutoApplyFilters(
    url: string,
    filters: Record<string, FilterValue>,
    debounceMs = 350,
) {
    const isFirstRender = useRef(true);
    const nextFilters = normalizeFilters(filters);
    const serializedFilters = JSON.stringify(nextFilters);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;

            return;
        }

        const timeoutId = window.setTimeout(() => {
            router.get(url, nextFilters, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            });
        }, debounceMs);

        return () => window.clearTimeout(timeoutId);
    }, [debounceMs, serializedFilters, url]);
}

export function useHasActiveFilterParams(keys: string[]) {
    const { url } = usePage();
    const queryString = url.split('?')[1];

    if (!queryString) {
        return false;
    }

    const params = new URLSearchParams(queryString);

    return keys.some((key) => {
        const value = params.get(key);

        return value !== null && value !== '';
    });
}