import React, { useEffect, useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FraudAnalysisResult, TriggeredRule } from '@/lib/fraud-engine';
import { motion } from 'framer-motion';
import { Shield, ShieldAlert, ShieldCheck, AlertTriangle, Fingerprint, MapPin, Monitor, DollarSign, Clock, ShoppingBag, Info, XCircle, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface FraudResultProps {
  result: FraudAnalysisResult | null;
}

const Counter = ({ value }: { value: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const increment = value / (duration / 16); // 60fps
    
    if (value === 0) {
      setCount(0);
      return;
    }

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{count}</span>;
};

// Map rule names to categories and icons
const getCategoryForRule = (label: string): string => {
  const lower = label.toLowerCase();
  if (lower.includes('country') || lower.includes('city') || lower.includes('location')) return 'Location';
  if (lower.includes('device') || lower.includes('browser') || lower.includes('operating system')) return 'Device';
  if (lower.includes('amount')) return 'Amount';
  if (lower.includes('merchant') || lower.includes('beneficiary')) return 'Merchant';
  return 'Behavior';
};

const getIconForRule = (label: string) => {
  const category = getCategoryForRule(label);
  switch (category) {
    case 'Location': return <MapPin className="w-4 h-4" />;
    case 'Device': return <Monitor className="w-4 h-4" />;
    case 'Amount': return <DollarSign className="w-4 h-4" />;
    case 'Merchant': return <ShoppingBag className="w-4 h-4" />;
    case 'Behavior': 
    default:
      if (label.toLowerCase().includes('vpn')) return <Shield className="w-4 h-4" />;
      return <Clock className="w-4 h-4" />;
  }
};

export function FraudResult({ result }: FraudResultProps) {
  if (!result) {
    return (
      <Card className="h-full border-border bg-white shadow-sm flex flex-col items-center justify-center text-center p-8" data-testid="card-fraud-result-empty">
        <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center mb-6">
          <Fingerprint className="w-10 h-10 text-primary/40" />
        </div>
        <h3 className="text-xl font-semibold text-slate-700 mb-2">Ready to Analyze</h3>
        <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
          Submit the transaction payload to run it through the fraud detection engine.
        </p>
      </Card>
    );
  }

  const { score, riskLevel, decision, triggeredRules, explanation } = result;

  const isLow = riskLevel === 'Low';
  const isMedium = riskLevel === 'Medium';
  const isHigh = riskLevel === 'High';

  const riskColorClass = isHigh ? 'text-destructive' : isMedium ? 'text-amber-500' : 'text-emerald-600';
  const riskBgClass = isHigh ? 'bg-destructive/10 text-destructive' : isMedium ? 'bg-amber-500/10 text-amber-600' : 'bg-emerald-500/10 text-emerald-600';
  const riskBorderClass = isHigh ? 'border-destructive/20' : isMedium ? 'border-amber-500/20' : 'border-emerald-500/20';
  
  const DecisionIcon = isHigh ? XCircle : isMedium ? AlertTriangle : CheckCircle2;

  // Compute category breakdown data
  const categoryData = useMemo(() => {
    const categories: Record<string, number> = {
      Location: 0,
      Device: 0,
      Amount: 0,
      Behavior: 0,
      Merchant: 0
    };
    
    triggeredRules.forEach(rule => {
      const cat = getCategoryForRule(rule.label);
      categories[cat] += rule.points;
    });

    return Object.entries(categories)
      .filter(([_, value]) => value > 0)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value); // sort descending
  }, [triggeredRules]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="h-full"
    >
      <Card className="h-full border-border bg-white shadow-sm flex flex-col relative overflow-hidden" data-testid="card-fraud-result">
        
        <CardHeader className="pb-4 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg font-semibold">Analysis Result</CardTitle>
            </div>
            <Badge variant="outline" className={`px-3 py-1 text-xs font-bold uppercase tracking-wider border ${riskBorderClass} ${riskBgClass}`} data-testid="badge-risk-level">
              {riskLevel} Risk
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-y-auto p-0 scrollbar-thin flex flex-col">
          
          {/* Top Section: Gauge */}
          <div className="flex flex-col items-center justify-center pt-8 pb-6 px-6">
            <div className="relative">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  stroke="currentColor"
                  strokeWidth="10"
                  fill="transparent"
                  className="text-slate-100"
                />
                <motion.circle
                  cx="96"
                  cy="96"
                  r="80"
                  stroke="currentColor"
                  strokeWidth="10"
                  fill="transparent"
                  strokeLinecap="round"
                  strokeDasharray="502.65"
                  initial={{ strokeDashoffset: 502.65 }}
                  animate={{ strokeDashoffset: 502.65 - (502.65 * score) / 100 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className={riskColorClass}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center mt-2">
                <span className="text-5xl font-bold font-mono tracking-tighter text-slate-800" data-testid="text-fraud-score">
                  <Counter value={score} />
                </span>
                <span className="text-sm font-medium text-slate-400 mt-1">/ 100</span>
              </div>
            </div>
          </div>

          {/* Decision Banner */}
          <div className={`py-4 px-6 border-y ${riskBorderClass} ${isHigh ? 'bg-destructive/5' : isMedium ? 'bg-amber-50' : 'bg-emerald-50'}`}>
            <div className="flex items-center gap-3">
              <DecisionIcon className={`w-6 h-6 ${riskColorClass}`} />
              <div className="flex-1">
                <h4 className={`text-sm font-bold uppercase tracking-wider ${riskColorClass}`} data-testid="text-decision">{decision}</h4>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-8">
            {/* Chart Section */}
            {categoryData.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Risk Factor Breakdown</h4>
                <div className="h-40 w-full" data-testid="chart-category-breakdown">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryData} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} width={80} />
                      <Tooltip 
                        cursor={{fill: 'transparent'}}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                        itemStyle={{ color: '#0f172a', fontWeight: 'bold' }}
                      />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={16}>
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.value >= 30 ? '#ef4444' : entry.value >= 15 ? '#f59e0b' : '#3b82f6'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Chips Section */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Triggered Rules</h4>
              {triggeredRules.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {triggeredRules.map((rule, idx) => {
                    const isRuleHigh = rule.points >= 30;
                    const isRuleMed = rule.points >= 10 && rule.points < 30;
                    const chipBg = isRuleHigh ? 'bg-destructive/10' : isRuleMed ? 'bg-amber-100' : 'bg-slate-100';
                    const chipText = isRuleHigh ? 'text-destructive' : isRuleMed ? 'text-amber-700' : 'text-slate-700';
                    const chipBorder = isRuleHigh ? 'border-destructive/20' : isRuleMed ? 'border-amber-200' : 'border-slate-200';
                    const badgeBg = isRuleHigh ? 'bg-destructive' : isRuleMed ? 'bg-amber-500' : 'bg-slate-400';

                    return (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 + (idx * 0.05) }}
                        className={`flex items-center gap-2 pl-2 pr-1 py-1 rounded-full border ${chipBorder} ${chipBg} ${chipText}`}
                        data-testid={`chip-rule-${idx}`}
                      >
                        {getIconForRule(rule.label)}
                        <span className="text-xs font-semibold">{rule.label}</span>
                        <span className={`text-[10px] font-bold text-white px-1.5 py-0.5 rounded-full ${badgeBg}`}>
                          +{rule.points}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-4 rounded-lg bg-slate-50 text-center border border-slate-100">
                  <p className="text-sm text-slate-500 font-medium">No risk rules were triggered.</p>
                </div>
              )}
            </div>

            {/* Explanation Section */}
            <div className="bg-primary/5 border-l-4 border-primary rounded-r-lg p-4">
              <div className="flex gap-3">
                <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-slate-700 leading-relaxed font-medium" data-testid="text-explanation">
                  {explanation}
                </p>
              </div>
            </div>
          </div>
          
        </CardContent>
      </Card>
    </motion.div>
  );
}
