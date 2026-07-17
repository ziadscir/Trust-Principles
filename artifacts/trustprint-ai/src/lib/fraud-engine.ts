export interface TransactionData {
  amount: number;
  country: string;
  city: string;
  time: string;
  merchantCategory: string;
  merchantName: string;
  deviceName: string;
  browser: string;
  operatingSystem: string;
  beneficiaryName: string;
  beneficiaryBank: string;
  recentTransactionsCount: number;
  vpnDetected: boolean;
  cardPresent: boolean;
  newBeneficiary: boolean;
  newMerchant: boolean;
}

export interface ProfileData {
  normalCountry: string;
  normalCity: string;
  normalDevice: string;
  normalBrowser: string;
  normalOperatingSystem: string;
  averageTransactionAmount: number;
  maxHistoricalTransaction: number;
  usualMerchantCategory: string;
  trustedMerchant: string;
  trustedBeneficiary: string;
  typicalTransactionTime: string;
  expectedTransactionsCount: number;
  trustedDevice: string;
  trustedIp: string;
}

export interface TriggeredRule {
  label: string;
  points: number;
}

export interface FraudAnalysisResult {
  score: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  decision: string;
  triggeredRules: TriggeredRule[];
  explanation: string;
}

function parseTime(timeStr: string): number {
  if (!timeStr) return 0;
  const [hours, minutes] = timeStr.split(':').map(Number);
  return (hours * 60) + minutes;
}

function compareStrings(a: string, b: string): boolean {
  if (!a || !b) return false;
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

export function analyzeFraud(transaction: TransactionData, profile: ProfileData): FraudAnalysisResult {
  let score = 0;
  const triggeredRules: TriggeredRule[] = [];

  const addRule = (label: string, points: number) => {
    score += points;
    triggeredRules.push({ label, points });
  };

  if (!compareStrings(transaction.country, profile.normalCountry)) {
    addRule('Different Country', 50);
  }
  
  if (!compareStrings(transaction.city, profile.normalCity)) {
    addRule('Different City', 10);
  }

  if (!compareStrings(transaction.deviceName, profile.normalDevice)) {
    addRule('Unknown Device', 40);
  }

  if (!compareStrings(transaction.browser, profile.normalBrowser)) {
    addRule('Different Browser', 15);
  }

  if (!compareStrings(transaction.operatingSystem, profile.normalOperatingSystem)) {
    addRule('Different Operating System', 15);
  }

  if (transaction.amount > profile.averageTransactionAmount) {
    addRule('Amount Exceeds Average', 10);
  }

  if (transaction.amount > profile.maxHistoricalTransaction) {
    addRule('Amount Exceeds Historical Maximum', 50);
  }

  if (!compareStrings(transaction.merchantCategory, profile.usualMerchantCategory)) {
    addRule('Unusual Merchant Category', 20);
  }

  if (transaction.newMerchant) {
    addRule('New Merchant', 10);
  }

  if (transaction.newBeneficiary) {
    addRule('New Beneficiary', 20);
  }

  if (transaction.time && profile.typicalTransactionTime) {
    const txTime = parseTime(transaction.time);
    const typicalTime = parseTime(profile.typicalTransactionTime);
    let diff = Math.abs(txTime - typicalTime);
    // Handle wrap around midnight
    if (diff > 12 * 60) {
      diff = (24 * 60) - diff;
    }
    if (diff > 3 * 60) {
      addRule('Unusual Time of Day', 10);
    }
  }

  if (transaction.recentTransactionsCount > profile.expectedTransactionsCount) {
    addRule('High Velocity (Excessive Recent Transactions)', 20);
  }

  if (transaction.vpnDetected) {
    addRule('VPN/Proxy Detected', 30);
  }

  if (!transaction.cardPresent) {
    addRule('Card Not Present', 10);
  }

  score = Math.min(score, 100);

  let riskLevel: 'Low' | 'Medium' | 'High';
  let decision: string;
  let explanation: string;

  if (score <= 29) {
    riskLevel = 'Low';
    decision = 'Approve';
    explanation = 'This transaction matches the customer\'s typical behavior. Amount, location, and device are all consistent with past patterns. Transaction approved.';
  } else if (score <= 69) {
    riskLevel = 'Medium';
    decision = 'Require OTP Verification';
    explanation = 'Several risk indicators were detected. We recommend additional verification before proceeding. The customer\'s context deviates from normal patterns.';
  } else {
    riskLevel = 'High';
    decision = 'Block Transaction & Temporarily Lock Card';
    explanation = 'Multiple high-risk signals were detected. Due to the high aggregate risk score, this transaction has been blocked and the card temporarily locked for the customer\'s protection.';
  }

  return {
    score,
    riskLevel,
    decision,
    triggeredRules,
    explanation,
  };
}