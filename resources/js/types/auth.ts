export type Client = {
    id: number;
    name: string;
    phone: string | null;
    email: string | null;
    address: string | null;
    login_email: string | null;
    report_header_bg: string | null;
    report_stamp: string | null;
    system_name: string | null;
    system_icon: string | null;
    favicon: string | null;
    email_report_enabled: boolean;
    email_report_address: string | null;
    email_report_frequency: 'daily' | 'weekly' | 'monthly';
};

export type User = {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    permission: string;
    client_id: number;
    client?: Client;
    roles?: string[];
    is_super_admin?: boolean;
    can_write?: boolean;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type Auth = {
    user: User;
    customer?: Customer;
};

export type Customer = {
    id: number;
    name: string;
    phone: string | null;
    address: string | null;
    rep: string | null;
    client_id: number;
    balance: number;
    login_email: string | null;
    client?: Client;
    created_at: string;
    updated_at: string;
};
