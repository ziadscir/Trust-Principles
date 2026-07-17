import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FraudAnalysisResult } from '@/lib/fraud-engine';
import { motion } from 'framer-motion';
import { Shield, ShieldAlert, ShieldCheck, AlertTriangle, Fingerprint } from 'lucide-react';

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

export function FraudResult({ result }: FraudResultProps) {
  if (!result) {
    return (
      <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm shadow-md flex flex-col items-center justify-center text-center p-8">
        <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-6">
          <Fingerprint className="w-8 h-8 text-muted-foreground opacity-50" />
        </div>
        <h3 className="text-xl font-medium text-muted-foreground mb-2">Awaiting Data</h3>
        <p className="text-sm text-muted-foreground/70 max-w-sm">
          Run an analysis on the left panel to view the fraud score and risk breakdown.
        </p>
      </Card>
    );
  }

  const { score, riskLevel, decision, triggeredRules, explanation } = result;

  const isLow = riskLevel === 'Low';
  const isMedium = riskLevel === 'Medium';
  const isHigh = riskLevel === 'High';

  const riskColor = isHigh ? 'text-destructive' : isMedium ? 'text-amber-500' : 'text-emerald-500';
  const riskBg = isHigh ? 'bg-destructive/10 border-destructive/20' : isMedium ? 'bg-amber-500/10 border-amber-500/20' : 'bg-emerald-500/10 border-emerald-500/20';
  const Icon = isHigh ? ShieldAlert : isMedium ? AlertTriangle : ShieldCheck;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="h-full"
    >
      <Card className="h-full border-border/50 bg-card shadow-lg flex flex-col relative overflow-hidden">
        {/* Decorative background glow */}
        <div className={`absolute -top-32 -right-32 w-64 h-64 rounded-full blur-3xl opacity-10 pointer-events-none ${isHigh ? 'bg-destructive' : isMedium ? 'bg-amber-500' : 'bg-emerald-500'}`} />
        
        <CardHeader className="pb-4 border-b bg-muted/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <CardTitle className="text-xl">Fraud Analysis Result</CardTitle>
            </div>
            <Badge variant="outline" className={`px-3 py-1 text-sm font-medium border ${riskBg} ${riskColor}`}>
              {riskLevel} Risk
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-thin">
          
          <div className="flex flex-col items-center justify-center pt-4 pb-6">
            <div className="relative">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="84"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-muted/30"
                />
                <motion.circle
                  cx="96"
                  cy="96"
                  r="84"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray="527.7"
                  initial={{ strokeDashoffset: 527.7 }}
                  animate={{ strokeDashoffset: 527.7 - (527.7 * score) / 100 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className={`${riskColor} drop-shadow-md`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-bold font-mono tracking-tighter">
                  <Counter value={score} />
                </span>
                <span className="text-sm text-muted-foreground uppercase tracking-widest mt-1">Score</span>
              </div>
            </div>
          </div>

          <div className={`p-5 rounded-lg border ${riskBg} flex flex-col items-center text-center space-y-3`}>
            <Icon className={`w-8 h-8 ${riskColor}`} />
            <div>
              <h4 className={`text-lg font-bold ${riskColor} mb-1`}>{decision}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{explanation}</p>
            </div>
          </div>

          {triggeredRules.length > 0 && (
            <div className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground border-b pb-2">Triggered Rules</h4>
              <ul className="space-y-3">
                {triggeredRules.map((rule, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + (idx * 0.1) }}
                    className="flex items-center justify-between p-3 rounded-md bg-muted/30 border border-border/50"
                  >
                    <span className="text-sm font-medium">{rule.label}</span>
                    <Badge variant="destructive" className="font-mono bg-destructive/20 text-destructive border-none hover:bg-destructive/30">
                      +{rule.points}
                    </Badge>
                  </motion.li>
                ))}
              </ul>
            </div>
          )}

          {triggeredRules.length === 0 && (
            <div className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground border-b pb-2">Triggered Rules</h4>
              <div className="p-4 rounded-md bg-muted/30 text-center border border-border/50">
                <p className="text-sm text-muted-foreground">No risk rules were triggered.</p>
              </div>
            </div>
          )}

        </CardContent>
      </Card>
    </motion.div>
  );
}