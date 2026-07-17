import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { TransactionForm } from '@/components/TransactionForm';
import { ProfileForm } from '@/components/ProfileForm';
import { FraudResult } from '@/components/FraudResult';
import { TransactionData, ProfileData, FraudAnalysisResult, analyzeFraud } from '@/lib/fraud-engine';
import { Fingerprint, ShieldCheck } from 'lucide-react';
import { Form } from '@/components/ui/form';
import { format } from 'date-fns';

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
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const onSubmit = (data: FormData) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const analysisResult = analyzeFraud(data.transaction, data.profile);
      setResult(analysisResult);
      setIsAnalyzing(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg text-primary flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <h1 className="font-semibold text-lg tracking-tight leading-none text-foreground">TrustPrint AI</h1>
              <span className="text-[11px] text-muted-foreground font-medium mt-1">Fraud Detection System</span>
            </div>
          </div>
          
          <div className="hidden md:flex text-primary font-bold text-xs tracking-widest uppercase">
            FRAUD DETECTION SYSTEM
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground font-medium">
            <div className="hidden md:block text-slate-500 font-mono text-xs" data-testid="live-clock">
              {format(time, "EEE, MMM d · HH:mm:ss")}
            </div>
            <div className="h-4 w-px bg-border hidden md:block"></div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-foreground text-xs font-semibold uppercase tracking-wider" data-testid="status-badge">System Active</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* Left Column - Transaction Info (5/12) */}
            <div className="lg:col-span-5 h-full">
              <TransactionForm isAnalyzing={isAnalyzing} />
            </div>

            {/* Middle Column - Results (4/12) */}
            <div className="lg:col-span-4 h-full">
              <FraudResult result={result} />
            </div>

            {/* Right Column - Profile Info (3/12) */}
            <div className="lg:col-span-3 h-full">
              <ProfileForm />
            </div>

          </form>
        </Form>
      </main>
    </div>
  );
}
