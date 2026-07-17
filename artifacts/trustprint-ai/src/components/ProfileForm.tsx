import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { UserCircle, MapPin, Monitor, CreditCard, Clock, Target } from 'lucide-react';

export function ProfileForm() {
  const { control } = useFormContext();

  return (
    <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm shadow-md flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <UserCircle className="h-5 w-5" />
          <CardTitle className="text-xl text-foreground">Customer Normal Profile</CardTitle>
        </div>
        <CardDescription>The baseline behavioral pattern for this customer.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto pr-4 scrollbar-thin">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <FormField control={control} name="profile.normalCountry" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5"/> Normal Country</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50 border-dashed" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="profile.normalCity" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5"/> Normal City</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50 border-dashed" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="profile.averageTransactionAmount" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5"><CreditCard className="w-3.5 h-3.5"/> Average Amount ($)</FormLabel>
              <FormControl>
                <Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value))} className="font-mono bg-background/50 border-dashed" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="profile.maxHistoricalTransaction" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5"><CreditCard className="w-3.5 h-3.5"/> Max Historical ($)</FormLabel>
              <FormControl>
                <Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value))} className="font-mono bg-background/50 border-dashed" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="profile.typicalTransactionTime" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5"/> Typical Time</FormLabel>
              <FormControl>
                <Input type="time" {...field} className="bg-background/50 border-dashed" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="profile.usualMerchantCategory" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5"><Target className="w-3.5 h-3.5"/> Usual Category</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-background/50 border-dashed">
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

          <FormField control={control} name="profile.normalDevice" render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-1.5"><Monitor className="w-3.5 h-3.5"/> Normal Device</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50 border-dashed" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="profile.normalBrowser" render={({ field }) => (
            <FormItem>
              <FormLabel>Normal Browser</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50 border-dashed" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="profile.normalOperatingSystem" render={({ field }) => (
            <FormItem>
              <FormLabel>Normal OS</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50 border-dashed" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="profile.expectedTransactionsCount" render={({ field }) => (
            <FormItem>
              <FormLabel>Expected Txns (5 mins)</FormLabel>
              <FormControl>
                <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} className="font-mono bg-background/50 border-dashed" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="profile.trustedMerchant" render={({ field }) => (
            <FormItem>
              <FormLabel>Trusted Merchant</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50 border-dashed" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="profile.trustedBeneficiary" render={({ field }) => (
            <FormItem>
              <FormLabel>Trusted Beneficiary</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50 border-dashed" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="profile.trustedDevice" render={({ field }) => (
            <FormItem>
              <FormLabel>Trusted Device</FormLabel>
              <FormControl>
                <Input {...field} className="bg-background/50 border-dashed" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

          <FormField control={control} name="profile.trustedIp" render={({ field }) => (
            <FormItem>
              <FormLabel>Trusted IP</FormLabel>
              <FormControl>
                <Input {...field} className="font-mono bg-background/50 border-dashed" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )} />

        </div>
      </CardContent>
    </Card>
  );
}