'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';

export default function ProfilePage() {
  const [name, setName] = useState('John Doe');
  const [bio, setBio] = useState('Creator, developer, and accessibility advocate.');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      alert('Profile updated successfully!');
    }, 1000);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold text-text-primary mb-8">Profile Settings</h1>

      <Card className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Avatar</h2>
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white text-3xl font-bold">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Avatar" className="w-full h-full rounded-full object-cover" />
            ) : (
              name.charAt(0).toUpperCase()
            )}
          </div>
          <div>
            <label htmlFor="avatar-upload" className="inline-block">
              <span className="inline-block px-4 py-2 bg-surface-light border border-border rounded-lg text-text-primary cursor-pointer hover:bg-surface transition-colors">
                Upload Image
              </span>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="sr-only"
                aria-label="Upload avatar image"
              />
            </label>
            <p className="text-sm text-text-secondary mt-2">
              JPG, PNG or GIF. Max 2MB.
            </p>
          </div>
        </div>
      </Card>

      <Card className="mb-6">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Basic Information</h2>
        <div className="space-y-6">
          <Input
            label="Display Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />

          <div>
            <label htmlFor="bio" className="block text-sm font-medium text-text-primary mb-2">
              Bio
            </label>
            <textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              placeholder="Tell people about yourself..."
              className="w-full px-4 py-2 bg-surface border border-surface-light rounded-lg text-text-primary placeholder-text-secondary focus:border-primary focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background resize-none"
              maxLength={160}
            />
            <p className="text-sm text-text-secondary mt-1">
              {bio.length}/160 characters
            </p>
          </div>
        </div>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </div>
  );
}
