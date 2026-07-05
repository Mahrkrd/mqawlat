import { usePage } from '@inertiajs/react';
import type { Auth } from '@/types';

/**
 * Role-based UI gating for the admin app, derived from the flags shared by the
 * backend (see HandleInertiaRequests). Mirrors the server-side route protection:
 *
 *  - isSuperAdmin — read-only across the app; the only role that manages Users.
 *  - canWrite     — Admin/user staff who may create/update/delete business data.
 */
export function usePermissions() {
    const { auth } = usePage<{ auth: Auth }>().props;
    const user = auth?.user;

    const isSuperAdmin = user?.is_super_admin === true;
    const canWrite = user?.can_write === true;

    return {
        isSuperAdmin,
        isAdmin: canWrite,
        canWrite,
    };
}
