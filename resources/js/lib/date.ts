import dayjs from 'dayjs';
import 'dayjs/locale/ar';
import 'dayjs/locale/en';
import i18n from '@/lib/i18n';

const KURDISH_MONTHS = [
    'کانوونی دووەم',
    'شوبات',
    'ئازار',
    'نیسان',
    'ئایار',
    'حوزەیران',
    'تەمموز',
    'ئاب',
    'ئەیلوول',
    'تشرینی یەکەم',
    'تشرینی دووەم',
    'کانوونی یەکەم',
];

function formatKurdish(d: dayjs.Dayjs, withTime: boolean) {
    const month = KURDISH_MONTHS[d.month()];
    const base = `${d.date()} ${month} ${d.year()}`;

    return withTime ? `${base} ${d.format('HH:mm')}` : base;
}

export function formatDate(
    value?: string | Date | null,
    withTime = false,
): string {
    if (!value) {
return '-';
}

    const d = dayjs(value);

    if (!d.isValid()) {
return '-';
}

    const lang = (i18n.language || 'ar').split('-')[0];

    if (lang === 'ckb') {
return formatKurdish(d, withTime);
}

    const locale = lang === 'en' ? 'en' : 'ar';

    return d
        .locale(locale)
        .format(withTime ? 'D MMMM YYYY HH:mm' : 'D MMMM YYYY');
}

export function formatDateShort(value?: string | Date | null): string {
    if (!value) {
return '-';
}

    const d = dayjs(value);

    if (!d.isValid()) {
return '-';
}

    return d.format('YYYY-MM-DD');
}
