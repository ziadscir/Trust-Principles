import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FraudAnalysisResult } from '@/lib/fraud-engine';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Fingerprint, AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';

interface FraudResultProps {
  result: FraudAnalysisResult | null;
}

const Counter = ({ value }: { value: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const increment = value / (duration / 16); 
    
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
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
          <Fingerprint className="w-10 h-10 text-primary/40" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Awaiting Transaction</h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          Submit the payload to begin fraud analysis.
        </p>
      </Card>
    );
  }

  const { score, riskLevel, decision, triggeredRules, explanation } = result;

  const isLow = riskLevel === 'Low';
  const isMedium = riskLevel === 'Medium';
  const isHigh = riskLevel === 'High';

  const riskColorClass = isHigh ? 'text-destructive' : isMedium ? 'text-amber-500' : 'text-emerald-500';
  const riskBorderClass = isHigh ? 'border-destructive/50' : isMedium ? 'border-amber-500/50' : 'border-emerald-500/50';
  const riskBg = isHigh ? 'bg-destructive/10 border-destructive/20 text-destructive' : isMedium ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500';
  
  const DecisionIcon = isHigh ? XCircle : isMedium ? AlertTriangle : CheckCircle2;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="h-full"
    >
      <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm shadow-md flex flex-col relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />

        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg font-semibold">Analysis Engine Result</CardTitle>
            </div>
            <Badge variant="outline" className={`px-3 py-1 text-xs font-bold uppercase tracking-wider border ${riskBorderClass} ${riskColorClass}`}>
              {riskLevel} Risk
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1 overflow-y-auto scrollbar-thin flex flex-col gap-6">
          
          <div className="flex flex-col items-center justify-center py-4">
            <div className="relative">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-muted/30"
                />
                <motion.circle
                  cx="96"
                  cy="96"
                  r="80"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeLinecap="round"
                  strokeDasharray="502.65"
                  initial={{ strokeDashoffset: 502.65 }}
                  animate={{ strokeDashoffset: 502.65 - (502.65 * score) / 100 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className={riskColorClass}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-bold font-mono tracking-tighter text-foreground">
                  <Counter value={score} />
                </span>
                <span className="text-xs font-medium text-muted-foreground mt-1 uppercase tracking-widest">Score</span>
              </div>
            </div>
          </div>

          <div className={`p-5 rounded-lg border ${riskBg} flex flex-col items-center text-center space-y-3 relative overflow-hidden`}>
            <DecisionIcon className="w-8 h-8" />
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-1">Recommended Action</h4>
              <p className="text-lg font-semibold">{decision}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Triggered Rules</h4>
            {triggeredRules.length > 0 ? (
              <div className="space-y-2">
                <AnimatePresence>
                  {triggeredRules.map((rule, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + (idx * 0.1) }}
                      className="flex items-center justify-between p-3 rounded-md bg-muted/30 border border-border/50"
                    >
                      <span className="text-sm font-medium text-foreground flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-primary/70" />
                        {rule.label}
                      </span>
                      <span className="text-xs font-bold font-mono text-primary px-2 py-1 rounded bg-primary/10">
                        +{rule.points}
                      </span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="p-4 rounded-md bg-muted/30 border border-border/50 text-center">
                <p className="text-sm text-muted-foreground font-medium">No risk rules were triggered.</p>
              </div>
            )}
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-4">
            <div className="flex gap-3">
              <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-sm text-foreground leading-relaxed">
                {explanation}
              </p>
            </div>
          </div>
          
        </CardContent>
      </Card>
    </motion.div>
  );
}