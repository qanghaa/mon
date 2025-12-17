import { QRPay, BanksObject } from 'vietnam-qr-pay';
import QRCode from 'qrcode';

export interface GenerateQRParams {
    bankBin: string;
    bankNumber: string;
    amount?: string;
    purpose?: string;
}

export interface BankInfo {
    name: string;
    shortName: string;
    bin: string;
    code: string;
}

/**
 * Get list of supported banks from vietnam-qr-pay
 */
export function getSupportedBanks(): BankInfo[] {
    return Object.entries(BanksObject).map(([code, bank]) => ({
        name: bank.name,
        shortName: bank.shortName,
        bin: bank.bin,
        code
    }));
}

/**
 * Generate VietQR content string
 */
export function generateVietQRContent(params: GenerateQRParams): string {
    const qrPay = QRPay.initVietQR({
        bankBin: params.bankBin,
        bankNumber: params.bankNumber,
        amount: params.amount,
        purpose: params.purpose
    });
    return qrPay.build();
}

/**
 * Generate QR code as Data URL (base64 image)
 */
export async function generateQRCodeImage(content: string): Promise<string> {
    return QRCode.toDataURL(content, {
        width: 300,
        margin: 2,
        color: {
            dark: '#000000',
            light: '#ffffff'
        }
    });
}

/**
 * Combined function: generate VietQR and return as image Data URL
 */
export async function generateVietQRImage(params: GenerateQRParams): Promise<{
    content: string;
    imageDataUrl: string;
}> {
    const content = generateVietQRContent(params);
    const imageDataUrl = await generateQRCodeImage(content);
    return { content, imageDataUrl };
}
