import * as React from 'react';
import { Input } from '@/components/ui/input';
import { useNumerals } from '@/hooks/use-numerals';
import { sanitizeNumericInput } from '@/lib/numerals';

interface NumericInputProps
    extends Omit<
        React.ComponentProps<typeof Input>,
        'value' | 'onChange' | 'type'
    > {
    /** Canonical value in Western digits (number or string). */
    value: number | string | null | undefined;
    /** Called with the sanitized Western-digit string on every edit. */
    onValueChange: (value: string) => void;
    /** Allow a decimal point. Defaults to true. */
    decimal?: boolean;
}

/**
 * Text input for numbers that shows and accepts the active language's digits
 * while always reporting a canonical Western-digit string. Typing Western or
 * Arabic-Indic digits both work; the field displays whichever the current
 * language uses, and re-renders (via `useNumerals`) when the language changes.
 */
export function NumericInput({
    value,
    onValueChange,
    decimal = true,
    inputMode,
    ...props
}: NumericInputProps) {
    const { toLocalized } = useNumerals();
    const display = toLocalized(value ?? '');

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        onValueChange(sanitizeNumericInput(e.target.value, decimal));
    }

    return (
        <Input
            {...props}
            type="text"
            inputMode={inputMode ?? (decimal ? 'decimal' : 'numeric')}
            value={display}
            onChange={handleChange}
        />
    );
}
