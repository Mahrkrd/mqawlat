export const FEE_KEYS = [
    'fee_customs',
    'fee_export_price',
    'fee_declaration',
    'fee_worker',
    'fee_sgs',
    'fee_discovery',
    'fee_name_change',
    'fee_discovery_tasreha',
    'fee_other',
    'fee_customs_penalty',
    'fee_dp',
] as const;

export type FeeKey = (typeof FEE_KEYS)[number];
