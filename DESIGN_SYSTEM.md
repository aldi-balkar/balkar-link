# Balkar Link - Design System & Style Guide

Dokumen ini berisi standarisasi style yang digunakan di frontend Balkar Link untuk konsistensi pengembangan selanjutnya.

---

## 🎨 Color Palette

### Primary Colors
```css
Blue Primary: #3B82F6 (blue-500)
Blue Dark: #2563EB (blue-600)
Blue Light: #60A5FA (blue-400)
```

### Gradient Colors
```css
/* Primary Gradient - Digunakan untuk tombol utama */
bg-gradient-to-r from-blue-500 to-blue-600

/* Emerald Gradient - Digunakan untuk teks gradient */
bg-gradient-to-r from-emerald-500 to-emerald-600
gradient: linear-gradient(to right, #10b981, #34d399, #5eead4)
```

### Background Colors
```css
Primary Background: #0F172A (slate-900) - Landing page
Dashboard Background: #FFFFFF (white)
Card Background: #FFFFFF (white)
Hover Background: #F8FAFC (slate-50)
Secondary Background: #F1F5F9 (slate-100)
```

### Text Colors
```css
Primary Text: #1E293B (slate-800) - Heading
Secondary Text: #475569 (slate-600) - Body
Tertiary Text: #64748B (slate-500) - Description
Light Text: #F1F5F9 (slate-100) - On dark background
White Text: #FFFFFF - On colored background
```

### Border Colors
```css
Default Border: #E2E8F0 (border-slate-200)
Hover Border: #CBD5E1 (border-slate-300)
Focus Border: #3B82F6 (border-blue-500)
```

### Status Colors
```css
Success: #10B981 (green-500)
Warning: #F59E0B (amber-500)
Error: #EF4444 (red-500)
Info: #3B82F6 (blue-500)
```

---

## 🔤 Typography

### Font Family
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 
             'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 
             'Helvetica Neue', sans-serif;
```

### Font Sizes
```css
/* Tailwind Classes */
text-xs: 0.75rem (12px)
text-sm: 0.875rem (14px)
text-base: 1rem (16px) - Default body
text-lg: 1.125rem (18px)
text-xl: 1.25rem (20px)
text-2xl: 1.5rem (24px)
text-3xl: 1.875rem (30px)
text-4xl: 2.25rem (36px)
text-5xl: 3rem (48px)
text-6xl: 3.75rem (60px)
```

### Font Weights
```css
font-normal: 400 - Body text
font-medium: 500 - Secondary heading
font-semibold: 600 - Card title, button
font-bold: 700 - Main heading
font-extrabold: 800 - Hero text
```

### Line Heights
```css
leading-tight: 1.25
leading-normal: 1.5 - Default
leading-relaxed: 1.625
```

---

## 🔘 Buttons

### Primary Button
```tsx
<button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-md hover:shadow-lg">
  Button Text
</button>
```

**Properties:**
- Background: Gradient blue-500 to blue-600
- Text: White, font-medium, text-sm
- Padding: px-4 py-2 (16px horizontal, 8px vertical)
- Border Radius: rounded-lg (8px)
- Shadow: shadow-md → shadow-lg on hover
- Transition: transition-all

### Secondary Button
```tsx
<button className="px-4 py-2 bg-blue-50 text-blue-600 text-sm font-medium rounded-lg hover:bg-blue-100 transition-colors">
  Button Text
</button>
```

**Properties:**
- Background: bg-blue-50 → bg-blue-100 on hover
- Text: text-blue-600, font-medium, text-sm
- Padding: px-4 py-2
- Border Radius: rounded-lg
- Transition: transition-colors

### Outline Button
```tsx
<button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-colors">
  Button Text
</button>
```

**Properties:**
- Background: white → bg-slate-50 on hover
- Border: border-slate-200 → border-slate-300 on hover
- Text: text-slate-700, font-medium, text-sm
- Padding: px-4 py-2
- Border Radius: rounded-lg

### Small Button
```tsx
<button className="px-3 py-1.5 bg-slate-100 text-slate-700 text-xs font-medium rounded-md hover:bg-slate-200 transition-colors">
  Button Text
</button>
```

**Properties:**
- Padding: px-3 py-1.5 (12px horizontal, 6px vertical)
- Text: text-xs (12px)
- Border Radius: rounded-md (6px)

### Icon Button
```tsx
<button className="w-8 h-8 bg-white rounded-full shadow-lg border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors">
  <svg className="w-4 h-4" />
</button>
```

**Properties:**
- Size: w-8 h-8 (32x32px)
- Shape: rounded-full
- Icon size: w-4 h-4 (16x16px)
- Shadow: shadow-lg
- Border: border-slate-200

---

## 📦 Cards

### Standard Card
```tsx
<div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
  {/* Card content */}
</div>
```

**Properties:**
- Background: white
- Border: border-slate-200, rounded-xl (12px)
- Padding: p-6 (24px)
- Shadow: shadow-sm → shadow-md on hover
- Transition: transition-shadow

### Compact Card
```tsx
<div className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm">
  {/* Card content */}
</div>
```

**Properties:**
- Border Radius: rounded-lg (8px)
- Padding: p-4 (16px)

### Card with Header
```tsx
<div className="bg-white rounded-xl border border-slate-200 shadow-sm">
  <div className="flex items-center justify-between p-6 border-b border-slate-200">
    <h2 className="text-base font-semibold text-slate-800">Title</h2>
  </div>
  <div className="p-6">
    {/* Card content */}
  </div>
</div>
```

---

## 🔗 Links & Navigation

### Text Link
```tsx
<a href="#" className="text-blue-600 hover:text-blue-700 transition-colors">
  Link Text
</a>
```

### Navigation Link (Active State)
```tsx
<Link 
  href="/path"
  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
    isActive 
      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md' 
      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
  }`}
>
  {/* Link content */}
</Link>
```

**Active State:**
- Background: Gradient blue-500 to blue-600
- Text: White
- Shadow: shadow-md

**Inactive State:**
- Text: text-slate-600 → text-slate-900 on hover
- Background: transparent → bg-slate-50 on hover

---

## 📝 Form Elements

### Input Field
```tsx
<input
  type="text"
  className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
  placeholder="Placeholder text"
/>
```

**Properties:**
- Width: w-full
- Padding: px-4 py-2.5
- Border: border-slate-200
- Border Radius: rounded-lg
- Focus: ring-2 ring-blue-500
- Transition: transition-all

### Select Dropdown
```tsx
<select className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white">
  <option>Option 1</option>
</select>
```

### Textarea
```tsx
<textarea
  className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
  rows={4}
  placeholder="Placeholder text"
/>
```

---

## 🏷️ Badges

### Primary Badge
```tsx
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
  Badge Text
</span>
```

### Red Dot Badge (Notification)
```tsx
<span className="w-2 h-2 bg-red-500 rounded-full" />
```

### Beta Badge
```tsx
<span className="px-2 py-0.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-[10px] font-semibold rounded">
  BETA
</span>
```

---

## 🎭 Icons

### Icon Size Standards
```tsx
/* Small Icon */
<svg className="w-4 h-4" /> // 16x16px

/* Medium Icon */
<svg className="w-5 h-5" /> // 20x20px

/* Large Icon */
<svg className="w-6 h-6" /> // 24x24px

/* Extra Large Icon */
<svg className="w-8 h-8" /> // 32x32px
```

### Icon with Text
```tsx
<div className="flex items-center gap-2">
  <svg className="w-4 h-4" />
  <span>Text</span>
</div>
```

**Properties:**
- Display: flex items-center
- Gap: gap-2 (8px)
- Icon size matches text size

---

## 📐 Spacing

### Standard Spacing Scale
```css
gap-1: 4px
gap-2: 8px
gap-3: 12px
gap-4: 16px
gap-6: 24px
gap-8: 32px

p-2: 8px
p-3: 12px
p-4: 16px
p-6: 24px
p-8: 32px

mb-2: 8px
mb-3: 12px
mb-4: 16px
mb-6: 24px
mb-8: 32px
```

### Grid Layout
```tsx
/* 2 Column Grid */
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

/* 3 Column Grid */
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

/* 4 Column Grid */
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
```

---

## 🎬 Animations & Transitions

### Standard Transitions
```css
/* Color Transition */
transition-colors

/* All Properties */
transition-all

/* Shadow Transition */
transition-shadow

/* Duration */
duration-300 (300ms) - Default
duration-500 (500ms) - Slower
```

### Custom Animations

#### Float Animation
```css
.float-animation {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}
```

#### Pulse Glow
```css
.pulse-glow {
  animation: pulse-glow 2s ease-in-out infinite;
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.3); }
  50% { box-shadow: 0 0 40px rgba(16, 185, 129, 0.6); }
}
```

#### Page Transition
```css
.page-transition {
  animation: fadeInUp 0.5s ease-out;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
```

#### Gradient Text
```css
.gradient-text {
  background: linear-gradient(to right, #10b981, #34d399, #5eead4);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

---

## 📱 Responsive Breakpoints

```css
sm: 640px   // Mobile landscape
md: 768px   // Tablet
lg: 1024px  // Desktop
xl: 1280px  // Large desktop
2xl: 1536px // Extra large desktop
```

### Responsive Patterns
```tsx
/* Hide on mobile, show on desktop */
className="hidden md:flex"

/* Show on mobile, hide on desktop */
className="md:hidden"

/* Responsive grid */
className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

/* Responsive padding */
className="px-4 md:px-6 lg:px-8"
```

---

## 🎯 Shadow System

```css
shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05)
shadow: 0 1px 3px rgba(0, 0, 0, 0.1)
shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1)
shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1)
shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.1)
```

**Usage:**
- Cards: shadow-sm (default), shadow-md (hover)
- Buttons: shadow-md (default), shadow-lg (hover)
- Floating elements: shadow-lg
- Modals/Overlays: shadow-xl

---

## 🔄 State Styles

### Hover States
```css
/* Button Hover */
hover:from-blue-600 hover:to-blue-700
hover:bg-slate-50
hover:shadow-lg

/* Link Hover */
hover:text-blue-700
hover:bg-slate-50

/* Card Hover */
hover:shadow-md
hover:border-slate-300
```

### Focus States
```css
focus:outline-none
focus:ring-2
focus:ring-blue-500
focus:border-transparent
```

### Active States
```css
active:scale-95
active:shadow-sm
```

### Disabled States
```css
disabled:opacity-50
disabled:cursor-not-allowed
disabled:hover:bg-blue-500
```

---

## 🎨 Component Examples

### Sidebar Menu Item
```tsx
<Link
  href="/dashboard"
  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
    isActive
      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md'
      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
  }`}
>
  <svg className="w-5 h-5" />
  <span className="font-medium">Menu Item</span>
</Link>
```

### Dashboard Card
```tsx
<div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
  <div className="flex items-center justify-between mb-4">
    <h3 className="text-base font-semibold text-slate-800">Card Title</h3>
    <button className="text-slate-400 hover:text-slate-600">
      <svg className="w-5 h-5" />
    </button>
  </div>
  <p className="text-sm text-slate-600">Card content</p>
</div>
```

### Stat Card
```tsx
<div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
  <div className="flex items-center gap-4">
    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
      <svg className="w-6 h-6 text-blue-600" />
    </div>
    <div>
      <p className="text-sm text-slate-600">Label</p>
      <p className="text-2xl font-bold text-slate-900">1,234</p>
    </div>
  </div>
</div>
```

### Avatar
```tsx
<div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
  <span className="text-white font-bold text-xl">A</span>
</div>
```

---

## 📋 Best Practices

### 1. Consistency
- Selalu gunakan color palette yang sudah didefinisikan
- Gunakan spacing scale yang konsisten (kelipatan 4px)
- Ikuti pattern button dan card yang sudah ada

### 2. Accessibility
- Gunakan `focus:ring-2` untuk semua interactive elements
- Pastikan contrast ratio minimal 4.5:1 untuk text
- Tambahkan `aria-label` untuk icon-only buttons

### 3. Performance
- Gunakan `transition-colors` untuk animasi sederhana
- Hindari `transition-all` jika tidak diperlukan
- Batasi penggunaan shadow yang kompleks

### 4. Responsive Design
- Mobile-first approach (default styling untuk mobile)
- Gunakan breakpoint md/lg untuk desktop
- Test di berbagai screen sizes

### 5. Code Organization
- Gunakan Tailwind classes, hindari custom CSS
- Grouping classes: layout → spacing → colors → typography → effects
- Extract reusable components

---

## 🛠️ Development Tools

### Tailwind Config
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#3B82F6',
          600: '#2563EB',
        }
      },
    },
  },
}
```

### VS Code Extensions
- Tailwind CSS IntelliSense
- Prettier (with Tailwind plugin)
- ESLint

---

## 📞 Support

Untuk pertanyaan atau saran tentang design system ini, hubungi tim development.

**Last Updated:** Januari 2026
**Version:** 1.0.0
