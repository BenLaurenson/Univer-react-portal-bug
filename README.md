# Univer Portal Bug Report - Interactive Demo

This repository contains an interactive demonstration of the **React Portal incompatibility bug** in Univer v0.10.11.

## 🐛 The Bug

**Univer v0.10.11 is incompatible with React Portals**, causing browser crashes when initialized inside portal-rendered components (modals, dialogs, dropdowns).

This affects all major React UI libraries:
- ❌ Radix UI Dialog
- ❌ shadcn/ui Dialog
- ❌ Material-UI Modal
- ❌ Ant Design Modal
- ❌ Chakra UI Modal
- ❌ Any library using `React.createPortal()`

## 🚀 Quick Start

### Prerequisites

- Node.js 22.x or 24.x
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### View the Demo

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📋 What's Included

### Interactive Tests

The demo includes 3 interactive tests you can run:

#### Test 1: Baseline (Embedded) ✅
- **Configuration**: Univer rendered directly, no modal
- **Uses Portal**: No
- **Result**: Works perfectly
- **Click to see**: Full spreadsheet functionality

#### Test 2: Custom Modal ✅
- **Configuration**: Custom overlay without React Portal
- **Uses Portal**: No
- **Result**: Works perfectly
- **Click to see**: Proves the issue is NOT with modals/overlays

#### Test 3: Radix Dialog ❌
- **Configuration**: Standard Radix UI Dialog with Portal
- **Uses Portal**: Yes
- **Result**: Browser freeze/crash
- **⚠️ WARNING**: Will cause your browser tab to hang

### Key Files

```
├── app/
│   ├── components/
│   │   ├── UniversheetInstance.tsx  # Shared Univer component
│   │   └── CustomModal.tsx          # Working modal (no portal)
│   ├── page.tsx                     # Interactive test page
│   └── layout.tsx                   # App layout (light theme)
├── BUG_REPORT.md                    # Comprehensive bug report
├── README.md                        # This file
└── package.json                     # Dependencies
```

## 🔍 How to Use This Demo

### Safe Testing

1. **Start with Test 1** - Click "Test 1: Baseline" to see working Univer
2. **Try Test 2** - Click "Test 2: Custom Modal" to see working modal approach
3. **View the results table** - See summary of all test outcomes

### Testing the Crash (Optional)

⚠️ **WARNING**: Test 3 will freeze your browser tab. You'll need to force-close it.

1. **Save any work** in other tabs first
2. Click "Test 3: Radix Dialog"
3. Browser will initialize Univer (you'll see console logs)
4. Then it will freeze completely
5. Force-close the tab (Cmd+W on Mac, Ctrl+W on Windows)

### Console Logging

Open browser DevTools (F12) to see detailed logging:

```
[Test 1: Embedded] Initializing Univer...
[Test 1: Embedded] ✅ Univer initialized successfully!
```

For Test 3 (the crash), you'll see:
```
[Test 3: Radix Dialog] Initializing Univer...
[Test 3: Radix Dialog] ✅ Univer initialized successfully!
[Browser freezes after this point - no more logs]
```

## 📖 Documentation

### Full Bug Report

See [BUG_REPORT.md](./BUG_REPORT.md) for:
- Detailed technical analysis
- Root cause explanation
- Reproduction steps
- Workaround code
- Recommendations for Univer team

### The Workaround

The working solution is to use custom modals WITHOUT React portals.

See `/app/components/CustomModal.tsx` for a complete implementation that:
- ✅ Works with Univer
- ✅ Handles keyboard (Escape key)
- ✅ Handles click-outside-to-close
- ✅ Manages body scroll
- ✅ Provides good UX

Example usage:
```tsx
import { CustomModal } from './components/CustomModal'

<CustomModal isOpen={isOpen} onClose={onClose} title="Spreadsheet Editor">
  <div ref={containerRef} style={{ width: '100%', height: '500px' }} />
</CustomModal>
```

## 🎨 UI Features

- **Light Theme**: Easy to read, professional appearance
- **Responsive Design**: Works on all screen sizes
- **Interactive**: Click cards to test each scenario
- **Status Badges**: Clear visual indicators of pass/fail
- **Results Table**: Summary view of all tests
- **Environment Info**: Shows exact versions being tested

## 🔧 Technical Details

### Environment

- **Next.js**: 15.2.4
- **React**: 19.2.0
- **Univer**: 0.10.11 (all packages)
- **Radix UI**: 1.1.4
- **TypeScript**: 5.x

### Configuration

#### next.config.mjs
```javascript
import { UniverPlugin } from '@univerjs/webpack-plugin'

export default {
  reactStrictMode: false, // Required for Univer

  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.plugins.push(new UniverPlugin())
    }
    return config
  },
}
```

#### Univer Setup
All tests use the same Univer configuration:
- Full plugin stack (RenderEngine, FormulaEngine, UI, Docs, Sheets, etc.)
- All CSS imports in correct order
- Facade imports for enhanced API
- Proper cleanup on unmount


## 🙏 Acknowledgments

This bug report was created to help:
- The Univer team identify and fix the portal incompatibility
- Developers encountering this issue find a workaround
- The React ecosystem improve canvas library compatibility

---

**For the complete technical analysis and recommendations, see [BUG_REPORT.md](./BUG_REPORT.md)**
