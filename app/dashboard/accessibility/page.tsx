'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Toggle from '@/components/ui/Toggle';

export default function AccessibilityPage() {
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [highContrast, setHighContrast] = useState(false);
  const [textOnly, setTextOnly] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert('Accessibility settings saved!');
    }, 1000);
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold text-text-primary mb-8">Accessibility Settings</h1>

      <Card className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Font Size</h2>
        <div className="flex gap-4">
          <button
            onClick={() => setFontSize('normal')}
            className={`flex-1 p-4 rounded-lg border-2 transition-all ${
              fontSize === 'normal'
                ? 'border-primary bg-primary/10'
                : 'border-surface-light hover:border-surface-light/50'
            }`}
            aria-pressed={fontSize === 'normal'}
          >
            <span className="text-base">Normal (16px)</span>
          </button>
          <button
            onClick={() => setFontSize('large')}
            className={`flex-1 p-4 rounded-lg border-2 transition-all ${
              fontSize === 'large'
                ? 'border-primary bg-primary/10'
                : 'border-surface-light hover:border-surface-light/50'
            }`}
            aria-pressed={fontSize === 'large'}
          >
            <span className="text-lg">Large (18px)</span>
          </button>
          <button
            onClick={() => setFontSize('xlarge')}
            className={`flex-1 p-4 rounded-lg border-2 transition-all ${
              fontSize === 'xlarge'
                ? 'border-primary bg-primary/10'
                : 'border-surface-light hover:border-surface-light/50'
            }`}
            aria-pressed={fontSize === 'xlarge'}
          >
            <span className="text-xl">Extra Large (20px)</span>
          </button>
        </div>
      </Card>

      <Card className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Visual Options</h2>
        <div className="space-y-6">
          <Toggle
            label="High Contrast Mode"
            description="Increase contrast for better readability"
            checked={highContrast}
            onChange={(e) => setHighContrast(e.target.checked)}
          />
          <Toggle
            label="Text-Only Mode"
            description="Remove all decorative elements and focus on content"
            checked={textOnly}
            onChange={(e) => setTextOnly(e.target.checked)}
          />
          <Toggle
            label="Reduce Motion"
            description="Minimize animations and transitions"
            checked={reduceMotion}
            onChange={(e) => setReduceMotion(e.target.checked)}
          />
        </div>
      </Card>

      <Card className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Screen Reader Support</h2>
        <p className="text-text-secondary mb-4">
          This platform is fully compatible with popular screen readers including:
        </p>
        <ul className="list-disc list-inside text-text-secondary space-y-2">
          <li>JAWS (Windows)</li>
          <li>NVDA (Windows)</li>
          <li>VoiceOver (macOS, iOS)</li>
          <li>TalkBack (Android)</li>
        </ul>
      </Card>

      <Card className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Keyboard Navigation</h2>
        <p className="text-text-secondary mb-4">
          All features are accessible via keyboard:
        </p>
        <ul className="space-y-2 text-text-secondary">
          <li><kbd className="px-2 py-1 bg-surface-light rounded text-sm">Tab</kbd> - Navigate forward</li>
          <li><kbd className="px-2 py-1 bg-surface-light rounded text-sm">Shift + Tab</kbd> - Navigate backward</li>
          <li><kbd className="px-2 py-1 bg-surface-light rounded text-sm">Enter</kbd> or <kbd className="px-2 py-1 bg-surface-light rounded text-sm">Space</kbd> - Activate buttons</li>
          <li><kbd className="px-2 py-1 bg-surface-light rounded text-sm">Esc</kbd> - Close modals/menus</li>
        </ul>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save Settings'}
        </Button>
      </div>
    </div>
  );
}
