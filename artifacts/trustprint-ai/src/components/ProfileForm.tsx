import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { UserCircle, MapPin, Monitor, CreditCard, Clock, Target, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export function ProfileForm() {
  const { control } = useFormContext();

  return (
    <Card className="h-full border-border bg-white shadow-sm flex flex-col" data-testid="card-profile-form">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-foreground">
            <UserCircle className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg font-semibold">Customer Profile</CardTitle>
          </div>
          <Badge variant="outline" className="text-[10px] uppercase tracking-wider font-semibold border-primary/20 text-primary bg-primary/5">
            Reference Baseline
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-5 overflow-y-auto pr-2 scrollbar-thin">
        
        {/* Location Group */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" />
            <span>Location Base</span>
          </div>
          <div className="grid grid-cols-1 gap-3 pl-1">
            <FormField control={control} name="profile.normalCountry" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Country</FormLabel>
                <FormControl>
                  <Input {...field} className="bg-muted/10 border-dashed text-sm" data-testid="input-profile-country" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField control={control} name="profile.normalCity" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">City</FormLabel>
                <FormControl>
                  <Input {...field} className="bg-muted/10 border-dashed text-sm" data-testid="input-profile-city" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>
        </div>

        <Separator />

        {/* Amounts Group */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <CreditCard className="w-3.5 h-3.5" />
            <span>Financial Baseline</span>
          </div>
          <div className="grid grid-cols-1 gap-3 pl-1">
            <FormField control={control} name="profile.averageTransactionAmount" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Avg Amount ($)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value))} className="font-mono bg-muted/10 border-dashed text-sm" data-testid="input-profile-avg-amount" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField control={control} name="profile.maxHistoricalTransaction" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Max Historical ($)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value))} className="font-mono bg-muted/10 border-dashed text-sm" data-testid="input-profile-max-amount" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>
        </div>

        <Separator />

        {/* Behavior Group */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5" />
            <span>Behavior Patterns</span>
          </div>
          <div className="grid grid-cols-1 gap-3 pl-1">
            <FormField control={control} name="profile.typicalTransactionTime" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Typical Time</FormLabel>
                <FormControl>
                  <Input type="time" {...field} className="font-mono bg-muted/10 border-dashed text-sm" data-testid="input-profile-time" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField control={control} name="profile.expectedTransactionsCount" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Expected Txns (5m)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} onChange={e => field.onChange(parseInt(e.target.value))} className="font-mono bg-muted/10 border-dashed text-sm" data-testid="input-profile-tx-count" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField control={control} name="profile.usualMerchantCategory" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Usual Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-muted/10 border-dashed text-sm" data-testid="select-profile-category">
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
          </div>
        </div>

        <Separator />

        {/* Device Group */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <Monitor className="w-3.5 h-3.5" />
            <span>Device Fingerprint</span>
          </div>
          <div className="grid grid-cols-1 gap-3 pl-1">
            <FormField control={control} name="profile.normalDevice" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Device</FormLabel>
                <FormControl>
                  <Input {...field} className="bg-muted/10 border-dashed text-sm" data-testid="input-profile-device" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField control={control} name="profile.normalBrowser" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Browser</FormLabel>
                <FormControl>
                  <Input {...field} className="bg-muted/10 border-dashed text-sm" data-testid="input-profile-browser" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField control={control} name="profile.normalOperatingSystem" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">OS</FormLabel>
                <FormControl>
                  <Input {...field} className="bg-muted/10 border-dashed text-sm" data-testid="input-profile-os" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>
        </div>

        <Separator />

        {/* Trusted Group */}
        <div className="space-y-3 pb-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Trusted Entities</span>
          </div>
          <div className="grid grid-cols-1 gap-3 pl-1">
            <FormField control={control} name="profile.trustedMerchant" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Trusted Merchant</FormLabel>
                <FormControl>
                  <Input {...field} className="bg-muted/10 border-dashed text-sm" data-testid="input-profile-trusted-merchant" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField control={control} name="profile.trustedBeneficiary" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Trusted Beneficiary</FormLabel>
                <FormControl>
                  <Input {...field} className="bg-muted/10 border-dashed text-sm" data-testid="input-profile-trusted-beneficiary" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField control={control} name="profile.trustedDevice" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Trusted Device</FormLabel>
                <FormControl>
                  <Input {...field} className="bg-muted/10 border-dashed text-sm" data-testid="input-profile-trusted-device" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField control={control} name="profile.trustedIp" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Trusted IP</FormLabel>
                <FormControl>
                  <Input {...field} className="font-mono bg-muted/10 border-dashed text-sm" data-testid="input-profile-trusted-ip" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </div>
        </div>

      </CardContent>
    </Card>
  );
}
