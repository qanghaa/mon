/**
 * Mocked MBBank service with login-based session
 * In production, this would use the actual mbbank package with real credentials
 */

export interface LoginCredentials {
    username: string;
    password: string;
}

export interface BankSession {
    isLoggedIn: boolean;
    username: string;
    accountNumber: string;
    accountName: string;
    balance: number;
    currency: string;
    lastUpdated: Date;
}

export interface Transaction {
    id: string;
    date: Date;
    amount: number;
    description: string;
    type: 'credit' | 'debit';
    balance: number;
}

/**
 * Mock user credentials database
 */
const MOCK_USERS: Record<string, { password: string; session: Omit<BankSession, 'isLoggedIn' | 'lastUpdated'> }> = {
    '0912345678': {
        password: '123456',
        session: {
            username: '0912345678',
            accountNumber: '0123456789',
            accountName: 'NGUYEN VAN A',
            balance: 15_500_000,
            currency: 'VND'
        }
    },
    '0987654321': {
        password: 'password',
        session: {
            username: '0987654321',
            accountNumber: '9876543210',
            accountName: 'TRAN THI B',
            balance: 42_350_000,
            currency: 'VND'
        }
    }
};

/**
 * Mock transaction history
 */
const MOCK_TRANSACTIONS: Transaction[] = [
    {
        id: 'TXN001',
        date: new Date('2024-12-15'),
        amount: 500_000,
        description: 'Chuyển tiền từ Nguyễn Văn A',
        type: 'credit',
        balance: 15_500_000
    },
    {
        id: 'TXN002',
        date: new Date('2024-12-14'),
        amount: 1_200_000,
        description: 'Thanh toán hóa đơn điện',
        type: 'debit',
        balance: 15_000_000
    },
    {
        id: 'TXN003',
        date: new Date('2024-12-13'),
        amount: 2_000_000,
        description: 'Tiền lương tháng 12',
        type: 'credit',
        balance: 16_200_000
    }
];

// Current session state (in-memory, would be stored properly in production)
let currentSession: BankSession | null = null;

/**
 * Login with username and password
 * Returns session on success, throws error on failure
 */
export async function login(credentials: LoginCredentials): Promise<BankSession> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const user = MOCK_USERS[credentials.username];

    if (!user || user.password !== credentials.password) {
        throw new Error('Tên đăng nhập hoặc mật khẩu không đúng');
    }

    currentSession = {
        isLoggedIn: true,
        ...user.session,
        lastUpdated: new Date()
    };

    return currentSession;
}

/**
 * Logout current session
 */
export function logout(): void {
    currentSession = null;
}

/**
 * Get current session (null if not logged in)
 */
export function getCurrentSession(): BankSession | null {
    return currentSession;
}

/**
 * Refresh balance for current session
 */
export async function refreshBalance(): Promise<BankSession> {
    if (!currentSession) {
        throw new Error('Chưa đăng nhập');
    }

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    currentSession = {
        ...currentSession,
        lastUpdated: new Date()
    };

    return currentSession;
}

/**
 * Get transaction history for current session
 */
export function getTransactionHistory(): Transaction[] {
    if (!currentSession) {
        return [];
    }
    return MOCK_TRANSACTIONS;
}

/**
 * Format currency in VND
 */
export function formatVND(amount: number): string {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(amount);
}
