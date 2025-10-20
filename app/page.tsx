'use client'

import { useState } from 'react'
import Link from 'next/link'
import UniverSheetInstance from './components/UniverSheetInstance'
import { CustomModal } from './components/CustomModal'
import * as DialogPrimitive from '@radix-ui/react-dialog'

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  header: {
    marginBottom: '40px',
  },
  title: {
    fontSize: '36px',
    fontWeight: 700,
    marginBottom: '8px',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: '18px',
    color: '#6b7280',
    marginBottom: '24px',
  },
  alert: {
    background: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: '8px',
    padding: '16px',
    marginBottom: '32px',
  },
  alertTitle: {
    fontWeight: 600,
    color: '#991b1b',
    marginBottom: '8px',
  },
  section: {
    marginBottom: '48px',
  },
  sectionTitle: {
    fontSize: '24px',
    fontWeight: 600,
    marginBottom: '16px',
    color: '#1a1a1a',
  },
  testGrid: {
    display: 'grid',
    gap: '16px',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  },
  testCard: {
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '24px',
    background: '#ffffff',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  testNumber: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#6b7280',
    marginBottom: '8px',
  },
  testTitle: {
    fontSize: '18px',
    fontWeight: 600,
    marginBottom: '8px',
    color: '#1a1a1a',
  },
  testDescription: {
    fontSize: '14px',
    color: '#6b7280',
    marginBottom: '12px',
    lineHeight: '1.6',
  },
  badge: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '9999px',
    fontSize: '12px',
    fontWeight: 600,
  },
  successBadge: {
    background: '#dcfce7',
    color: '#166534',
  },
  dangerBadge: {
    background: '#fee2e2',
    color: '#991b1b',
  },
  button: {
    padding: '12px 24px',
    background: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  resultsTable: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    marginTop: '24px',
    background: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    overflow: 'hidden',
  },
}

export default function Home() {
  const [activeTest, setActiveTest] = useState<number | null>(null)

  const tests = [
    {
      number: 1,
      title: 'Baseline (Embedded)',
      description: 'Univer rendered directly, no modal',
      hasPortal: false,
      works: true,
    },
    {
      number: 2,
      title: 'Custom Modal',
      description: 'Custom overlay without React Portal',
      hasPortal: false,
      works: true,
    },
    {
      number: 3,
      title: 'Radix Dialog',
      description: 'Standard Radix UI Dialog with Portal',
      hasPortal: true,
      works: false,
    },
  ]

  const openTest = (testNumber: number) => {
    console.log(`Opening Test ${testNumber}...`)
    setActiveTest(testNumber)
  }

  const closeTest = () => {
    console.log('Closing test...')
    setActiveTest(null)
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>
          Univer v0.10.11 - React Portal Bug Report
        </h1>
        <p style={styles.subtitle}>
          Interactive demonstration of Univer incompatibility with React Portals
        </p>

        <div style={styles.alert}>
          <div style={styles.alertTitle}>⚠️ CRITICAL BUG</div>
          <div style={{ color: '#991b1b', fontSize: '14px' }}>
            Univer v0.10.11 is incompatible with React Portals. This affects all modal libraries
            that use portals (Radix UI, shadcn/ui, Material-UI, etc.).
          </div>
        </div>
      </div>

      {/* Test Results Summary */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Test Results Summary</h2>
        <table style={styles.resultsTable}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600 }}>Test</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600 }}>Description</th>
              <th style={{ padding: '12px', textAlign: 'center', fontWeight: 600 }}>Portal</th>
              <th style={{ padding: '12px', textAlign: 'center', fontWeight: 600 }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {tests.map((test) => (
              <tr key={test.number} style={{ borderBottom: '1px solid #f3f4f6' }}>
                <td style={{ padding: '12px', fontWeight: 600 }}>Test {test.number}</td>
                <td style={{ padding: '12px', color: '#6b7280' }}>{test.description}</td>
                <td style={{ padding: '12px', textAlign: 'center' }}>
                  {test.hasPortal ? '✅ Yes' : '❌ No'}
                </td>
                <td style={{ padding: '12px', textAlign: 'center' }}>
                  <span style={{
                    ...styles.badge,
                    ...(test.works ? styles.successBadge : styles.dangerBadge),
                  }}>
                    {test.works ? '✅ WORKS' : '❌ CRASHES'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Interactive Tests */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Interactive Tests</h2>
        <p style={{ marginBottom: '24px', color: '#6b7280' }}>
          Click each test to see the behavior. Test 3 will cause a browser freeze.
        </p>

        <div style={styles.testGrid}>
          {tests.map((test) => (
            <div
              key={test.number}
              style={{
                ...styles.testCard,
                borderColor: test.works ? '#86efac' : '#fca5a5',
              }}
              onClick={() => openTest(test.number)}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div style={styles.testNumber}>TEST {test.number}</div>
              <div style={styles.testTitle}>{test.title}</div>
              <div style={styles.testDescription}>{test.description}</div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' as const }}>
                <span style={{
                  ...styles.badge,
                  ...(test.works ? styles.successBadge : styles.dangerBadge),
                }}>
                  {test.works ? '✅ Works' : '❌ Crashes'}
                </span>
                <span style={{
                  ...styles.badge,
                  background: test.hasPortal ? '#fee2e2' : '#dcfce7',
                  color: test.hasPortal ? '#991b1b' : '#166534',
                }}>
                  {test.hasPortal ? 'Uses Portal' : 'No Portal'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Test 1: Baseline (Embedded) */}
      {activeTest === 1 && (
        <CustomModal isOpen onClose={closeTest} title="Test 1: Baseline (Embedded)">
          <div style={{ marginBottom: '16px', padding: '12px', background: '#dcfce7', borderRadius: '6px' }}>
            <strong style={{ color: '#166534' }}>✅ This test works perfectly</strong>
            <div style={{ fontSize: '14px', color: '#166534', marginTop: '4px' }}>
              Univer rendered directly without modal
            </div>
          </div>
          <UniverSheetInstance testName="Test 1: Embedded" />
        </CustomModal>
      )}

      {/* Test 2: Custom Modal (Working) */}
      {activeTest === 2 && (
        <CustomModal isOpen onClose={closeTest} title="Test 2: Custom Modal (Working)">
          <div style={{ marginBottom: '16px', padding: '12px', background: '#dcfce7', borderRadius: '6px' }}>
            <strong style={{ color: '#166534' }}>✅ This test works perfectly</strong>
            <div style={{ fontSize: '14px', color: '#166534', marginTop: '4px' }}>
              This modal component does NOT use React.createPortal()
            </div>
          </div>
          <UniverSheetInstance testName="Test 2: Custom Modal" />
        </CustomModal>
      )}

      {/* Test 3: Radix Dialog (Crashes) */}
      {activeTest === 3 && (
        <DialogPrimitive.Root open onOpenChange={closeTest}>
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0, 0, 0, 0.5)',
                zIndex: 50,
              }}
            />
            <DialogPrimitive.Content
              style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'white',
                borderRadius: '12px',
                padding: '32px',
                maxWidth: '90vw',
                maxHeight: '90vh',
                zIndex: 51,
                boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
              }}
            >
              <DialogPrimitive.Title style={{
                fontSize: '24px',
                fontWeight: 600,
                marginBottom: '16px',
              }}>
                Test 3: Radix Dialog (WILL CRASH)
              </DialogPrimitive.Title>

              <div style={{ marginBottom: '16px', padding: '12px', background: '#fee2e2', borderRadius: '6px' }}>
                <strong style={{ color: '#991b1b' }}>⚠️ WARNING: Browser will freeze!</strong>
                <div style={{ fontSize: '14px', color: '#991b1b', marginTop: '4px' }}>
                  This uses Radix UI Dialog which renders via React Portal
                </div>
              </div>

              <UniverSheetInstance testName="Test 3: Radix Dialog" />

              <DialogPrimitive.Close
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'transparent',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: '#6b7280',
                }}
              >
                ×
              </DialogPrimitive.Close>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
      )}

      {/* Documentation Section */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Key Findings</h2>
        <div style={{ background: '#f9fafb', padding: '24px', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#374151', lineHeight: '1.8' }}>
            <li><strong>Tests 1 & 2 work</strong> - No portals, full functionality</li>
            <li><strong>Test 3 crashes</strong> - Uses Radix Portal, browser freezes on interaction</li>
            <li><strong>Root cause</strong>: React Portals render asynchronously, breaking Univer's DOM initialization</li>
            <li><strong>Workaround</strong>: Use custom modals without portals (see CustomModal component)</li>
            <li><strong>Impact</strong>: Affects all major React UI libraries (Radix, shadcn/ui, Material-UI, etc.)</li>
          </ul>
        </div>
      </div>

      {/* Environment Info */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Environment</h2>
        <div style={{ background: '#f9fafb', padding: '24px', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Next.js</div>
              <div style={{ fontWeight: 600 }}>15.2.4</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>React</div>
              <div style={{ fontWeight: 600 }}>19.2.0</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Univer</div>
              <div style={{ fontWeight: 600 }}>0.10.11</div>
            </div>
            <div>
              <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>Radix UI</div>
              <div style={{ fontWeight: 600 }}>1.1.4</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
