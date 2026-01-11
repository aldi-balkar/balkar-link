'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { PRICING_PLANS } from '@/lib/constants';

export default function BillingPage() {
  const [currentPlan] = useState('Free');
  const [isUpgrading, setIsUpgrading] = useState(false);

  const handleUpgrade = (planName: string) => {
    setIsUpgrading(true);
    setTimeout(() => {
      setIsUpgrading(false);
      alert(`Upgrading to ${planName}...`);
    }, 1000);
  };

  return (
    <div className="max-w-5xl">
      <h1 className="text-3xl font-bold text-text-primary mb-8">Billing & Subscription</h1>

      <Card className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-text-primary mb-2">Current Plan</h2>
            <p className="text-3xl font-bold text-primary">{currentPlan}</p>
          </div>
          <div className="text-right">
            <p className="text-text-secondary mb-2">Next billing date</p>
            <p className="text-text-primary font-semibold">N/A</p>
          </div>
        </div>
      </Card>

      <h2 className="text-2xl font-bold text-text-primary mb-6">Upgrade Your Plan</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {PRICING_PLANS.map((plan, index) => (
          <Card key={index} className="relative">
            {plan.badge && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
                {plan.badge}
              </div>
            )}
            <h3 className="text-2xl font-bold text-text-primary mb-2">
              {plan.name}
            </h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-primary">
                ${plan.price}
              </span>
              <span className="text-text-secondary">/month</span>
            </div>
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-start">
                  <svg
                    className="w-5 h-5 text-primary mt-0.5 mr-2 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-text-secondary">{feature}</span>
                </li>
              ))}
            </ul>
            {currentPlan === plan.name ? (
              <Button variant="secondary" className="w-full" disabled>
                Current Plan
              </Button>
            ) : (
              <Button
                variant={index === 1 ? 'primary' : 'secondary'}
                className="w-full"
                onClick={() => handleUpgrade(plan.name)}
                disabled={isUpgrading}
              >
                {isUpgrading ? 'Processing...' : 'Upgrade'}
              </Button>
            )}
          </Card>
        ))}
      </div>

      <Card>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Billing Information</h2>
        <p className="text-text-secondary mb-4">
          No payment method on file.
        </p>
        <Button variant="secondary">Add Payment Method</Button>
      </Card>
    </div>
  );
}
