import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { translateFlashMessage } from '@/lib/i18n';

export function useFlashToast() {
    const { flash } = usePage<{ flash: { success?: string; error?: string } }>()
        .props;
    const { t, i18n } = useTranslation();

    useEffect(() => {
        if (flash?.success) {
            toast.success(translateFlashMessage(flash.success, t));
        }

        if (flash?.error) {
            toast.error(translateFlashMessage(flash.error, t));
        }
    }, [flash, t, i18n.language]);
}
