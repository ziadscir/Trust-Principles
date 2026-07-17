import React, { useEffect, useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { TransactionForm } from '@/components/TransactionForm';
import { ProfileForm } from '@/components/ProfileForm';
import { FraudResult } from '@/components/FraudResult';
import { TransactionData, ProfileData, FraudAnalysisResult, analyzeFraud } from '@/lib/fraud-engine';
import { ShieldCheck, Fingerprint, Activity } from 'lucide-react';
import { Form } from '@/components/ui/form';

const DEFAULT_PROFILE: ProfileData = {
  normalCountry: "United States",
  normalCity: "New York",
  normalDevice: "MacBook Pro",
  normalBrowser: "Chrome",
  normalOperatingSystem: "macOS",
  averageTransactionAmount: 500,
  maxHistoricalTransaction: 3000,
  usualMerchantCategory: "Retail",
  trustedMerchant: "Amazon",
  trustedBeneficiary: "John Smith",
  typicalTransactionTime: "14:00",
  expectedTransactionsCount: 3,
  trustedDevice: "MacBook Pro",
  trustedIp: "192.168.1.1",
};

const DEFAULT_TRANSACTION: TransactionData = {
  amount: 2500,
  country: "United States",
  city: "New York",
  time: "14:30",
  merchantCategory: "Retail",
  merchantName: "Apple Store",
  deviceName: "MacBook Pro",
  browser: "Chrome",
  operatingSystem: "macOS",
  beneficiaryName: "Apple Inc",
  beneficiaryBank: "Chase",
  recentTransactionsCount: 1,
  vpnDetected: false,
  cardPresent: false,
  newBeneficiary: false,
  newMerchant: false,
};

type FormData = {
  transaction: TransactionData;
  profile: ProfileData;
};

export function Dashboard() {
  const form = useForm<FormData>({
    defaultValues: {
      transaction: DEFAULT_TRANSACTION,
      profile: DEFAULT_PROFILE,
    }
  });

  const [result, setResult] = useState<FraudAnalysisResult | null>(null);

  const onSubmit = (data: FormData) => {
    const analysisResult = analyzeFraud(data.transaction, data.profile);
    setResult(analysisResult);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border/40 bg-card/30 backdrop-blur-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/20 p-2 rounded-lg text-primary">
              <Fingerprint className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight leading-none text-foreground">TrustPrint AI</h1>
              <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Risk Terminal</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              System Active
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-8rem)] min-h-[800px]">
            
            {/* Left Column - Inputs */}
            <div className="lg:col-span-7 flex flex-col gap-6 h-full">
              <div className="flex-1 min-h-[400px]">
                <TransactionForm />
              </div>
              <div className="flex-1 min-h-[400px]">
                <ProfileForm />
              </div>
            </div>

            {/* Right Column - Results */}
            <div className="lg:col-span-5 h-full">
              <FraudResult result={result} />
            </div>

          </form>
        </Form>
      </main>
    </div>
  );
}