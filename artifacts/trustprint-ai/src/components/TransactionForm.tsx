import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Search, MapPin, Monitor, CreditCard, Clock, Target, Loader2 } from 'lucide-react';

interface TransactionFormProps {
  isAnalyzing: boolean;
}

export function TransactionForm({ isAnalyzing }: TransactionFormProps) {
  const { control } = useFormContext();

  return (
    <Card className="h-full border-border bg-white shadow-sm flex flex-col border-l-4 border-l-primary" data-testid="card-transaction-form">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2 text-primary">
          <CreditCard className="h-5 w-5" />
          <CardTitle className="text-lg text-foreground font-semibold">Transaction Information</CardTitle>
        </div>
        <CardDescription className="text-muted-foreground text-xs">Live incoming transaction data payload.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4 flex-1">
          
          <FormField control={control} name="transaction.amount" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider"><CreditCard className="w-3.5 h-3.5"/> Amount ($)</FormLabel>
              <FormControl>
                <Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value))} className="font-mono bg-white focus-visible:ring-primary/50" data-testid="input-transaction-amount" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.time" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider"><Clock className="w-3.5 h-3.5"/> Time</FormLabel>
              <FormControl>
                <Input type="time" {...field} className="font-mono bg-white focus-visible:ring-primary/50" data-testid="input-transaction-time" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.country" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider"><MapPin className="w-3.5 h-3.5"/> Country</FormLabel>
              <FormControl>
                <Input {...field} className="bg-white focus-visible:ring-primary/50" data-testid="input-transaction-country" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.city" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider"><MapPin className="w-3.5 h-3.5"/> City</FormLabel>
              <FormControl>
                <Input {...field} className="bg-white focus-visible:ring-primary/50" data-testid="input-transaction-city" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.merchantCategory" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider"><Target className="w-3.5 h-3.5"/> Merchant Category</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-white focus-visible:ring-primary/50" data-testid="select-transaction-category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Retail">Retail</SelectItem>
                  <SelectItem value="Food & Dining">Food & Dining</SelectItem>
                  <SelectItem value="Travel">Travel</SelectItem>
                  <SelectItem value="Entertainment">Entertainment</SelectItem>
                  <SelectItem value="Healthcare">Healthcare</SelectItem>
                  <SelectItem value="Gas & Fuel">Gas & Fuel</SelectItem>
                  <SelectItem value="Online Services">Online Services</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.merchantName" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Merchant Name</FormLabel>
              <FormControl>
                <Input {...field} className="bg-white focus-visible:ring-primary/50" data-testid="input-transaction-merchant" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.deviceName" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider"><Monitor className="w-3.5 h-3.5"/> Device Name</FormLabel>
              <FormControl>
                <Input {...field} className="bg-white focus-visible:ring-primary/50" data-testid="input-transaction-device" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.browser" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Browser</FormLabel>
              <FormControl>
                <Input {...field} className="bg-white focus-visible:ring-primary/50" data-testid="input-transaction-browser" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.operatingSystem" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Operating System</FormLabel>
              <FormControl>
                <Input {...field} className="bg-white focus-visible:ring-primary/50" data-testid="input-transaction-os" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.recentTransactionsCount" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Transactions (5m)</FormLabel>
              <FormControl>
                <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} className="font-mono bg-white focus-visible:ring-primary/50" data-testid="input-transaction-recent-count" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.beneficiaryName" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Beneficiary Name</FormLabel>
              <FormControl>
                <Input {...field} className="bg-white focus-visible:ring-primary/50" data-testid="input-transaction-beneficiary-name" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.beneficiaryBank" render={({ field }) => (
            <FormItem>
              <FormLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Beneficiary Bank</FormLabel>
              <FormControl>
                <Input {...field} className="bg-white focus-visible:ring-primary/50" data-testid="input-transaction-beneficiary-bank" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <div className="col-span-1 md:col-span-2 pt-2 grid grid-cols-2 gap-4">
            <FormField control={control} name="transaction.vpnDetected" render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between p-3 border rounded-md bg-muted/10 space-y-0 shadow-sm">
                <FormLabel className="cursor-pointer text-sm font-medium">VPN Detected</FormLabel>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-vpn" />
                </FormControl>
              </FormItem>
            )} />

            <FormField control={control} name="transaction.cardPresent" render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between p-3 border rounded-md bg-muted/10 space-y-0 shadow-sm">
                <FormLabel className="cursor-pointer text-sm font-medium">Card Present</FormLabel>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-card-present" />
                </FormControl>
              </FormItem>
            )} />

            <FormField control={control} name="transaction.newBeneficiary" render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between p-3 border rounded-md bg-muted/10 space-y-0 shadow-sm">
                <FormLabel className="cursor-pointer text-sm font-medium">New Beneficiary</FormLabel>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-new-beneficiary" />
                </FormControl>
              </FormItem>
            )} />

            <FormField control={control} name="transaction.newMerchant" render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between p-3 border rounded-md bg-muted/10 space-y-0 shadow-sm">
                <FormLabel className="cursor-pointer text-sm font-medium">New Merchant</FormLabel>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-new-merchant" />
                </FormControl>
              </FormItem>
            )} />
          </div>

        </div>

        <div className="mt-6 pt-4 border-t sticky bottom-0 bg-white pb-1">
          <Button 
            type="submit" 
            className="w-full h-14 text-md font-semibold bg-primary hover:bg-primary/90 text-white shadow-md transition-all rounded-xl"
            disabled={isAnalyzing}
            data-testid="button-analyze-transaction"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Search className="w-5 h-5 mr-2" />
                Analyze Transaction
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
