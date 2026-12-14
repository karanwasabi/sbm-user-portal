import { SbmWordmark } from '@/components/brand/sbm-wordmark';
import { AuthLayout } from '@/components/layout/auth-layout';
import { RENEWALS_CLOSED_MESSAGE } from '@/lib/renewals-closed';

export function RenewalsClosedView() {
  return (
    <AuthLayout variant="account">
      <div className="mx-auto flex w-full max-w-[420px] flex-col gap-5 py-2">
        <div className="text-center">
          <div className="mb-5 flex justify-center overflow-x-auto">
            <SbmWordmark size="lg" showSubtitle={false} />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Renew Take Control</h1>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-700">
          <p className="font-semibold text-slate-900">Renewals temporarily unavailable</p>
          <p className="mt-1">{RENEWALS_CLOSED_MESSAGE}</p>
        </div>
      </div>
    </AuthLayout>
  );
}
