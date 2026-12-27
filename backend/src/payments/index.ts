import paystackProvider from './paystack';
import type { PaymentProvider } from './types';

const providers: Record<string, PaymentProvider> = {
  paystack: paystackProvider,
};

export const isPaymentEnabled = (): boolean =>
  process.env.PAYMENT_ENABLED?.trim().toLowerCase() === 'true';

export const getPaymentProvider = (): PaymentProvider | null => {
  const providerName = (process.env.PAYMENT_PROVIDER ?? 'paystack').trim().toLowerCase();
  return providers[providerName] ?? null;
};

export const getPaymentConfigurationError = (): string | null => {
  if (!isPaymentEnabled()) return null;

  const providerName = (process.env.PAYMENT_PROVIDER ?? 'paystack').trim().toLowerCase();
  if (!providers[providerName]) {
    return `Unsupported payment provider: ${providerName}.`;
  }

  if (providerName === 'paystack' && !process.env.PAYSTACK_SECRET_KEY?.trim()) {
    return 'PAYSTACK_SECRET_KEY must be configured when payments are enabled.';
  }

  return null;
};
