import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Search, MapPin, Monitor, CreditCard, Clock, Activity, Target } from 'lucide-react';

export function TransactionForm() {
  const { control } = useFormContext();

  return (
    <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm shadow-md flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2 text-primary">
          <Activity className="h-5 w-5" />
          <CardTitle className="text-xl">Transaction to Analyze</CardTitle>
        </div>
        <CardDescription>Input the details of the new transaction to assess its risk level.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto pr-4 scrollbar-thin">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <FormField control={control} name="transaction.amount" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5"><CreditCard className="w-3.5 h-3.5"/> Amount ($)</FormLabel>
              <FormControl>
                <Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value))} className="font-mono bg-background/50" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.time" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5"/> Time</FormLabel>
              <FormControl>
                <Input type="time" {...field} className="bg-background/50" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.country" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5"/> Country</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.city" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5"/> City</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.merchantCategory" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5"><Target className="w-3.5 h-3.5"/> Merchant Category</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-background/50">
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
              <FormLabel>Merchant Name</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.deviceName" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5"><Monitor className="w-3.5 h-3.5"/> Device Name</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.browser" render={({ field }) => (
            <FormItem>
              <FormLabel>Browser</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.operatingSystem" render={({ field }) => (
            <FormItem>
              <FormLabel>Operating System</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.recentTransactionsCount" render={({ field }) => (
            <FormItem>
              <FormLabel>Transactions (Last 5 mins)</FormLabel>
              <FormControl>
                <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} className="font-mono bg-background/50" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.beneficiaryName" render={({ field }) => (
            <FormItem>
              <FormLabel>Beneficiary Name</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="transaction.beneficiaryBank" render={({ field }) => (
            <FormItem>
              <FormLabel>Beneficiary Bank</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <div className="col-span-1 md:col-span-2 pt-2 grid grid-cols-2 gap-4">
            <FormField control={control} name="transaction.vpnDetected" render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between p-3 border rounded-md bg-background/30 space-y-0">
                <FormLabel className="cursor-pointer">VPN Detected</FormLabel>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
              </FormItem>
            )} />

            <FormField control={control} name="transaction.cardPresent" render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between p-3 border rounded-md bg-background/30 space-y-0">
                <FormLabel className="cursor-pointer">Card Present</FormLabel>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
              </FormItem>
            )} />

            <FormField control={control} name="transaction.newBeneficiary" render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between p-3 border rounded-md bg-background/30 space-y-0">
                <FormLabel className="cursor-pointer">New Beneficiary</FormLabel>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
              </FormItem>
            )} />

            <FormField control={control} name="transaction.newMerchant" render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between p-3 border rounded-md bg-background/30 space-y-0">
                <FormLabel className="cursor-pointer">New Merchant</FormLabel>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
              </FormItem>
            )} />
          </div>

        </div>

        <div className="mt-6 pt-4 border-t sticky bottom-0 bg-card/90 backdrop-blur-md pb-2">
          <Button type="submit" className="w-full h-12 text-md font-medium group">
            <Search className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
            Analyze Transaction
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}