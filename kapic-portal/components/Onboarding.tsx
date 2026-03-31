import { OnboardingStep, Client } from '@/lib/types'

interface Props {
  steps: OnboardingStep[]
  client: Client
}

export default function Onboarding({ steps, client }: Props) {
  return (
    <div>
      <div className="mb-7">
        <div className="font-bebas text-4xl tracking-wide">Onboarding</div>
        <div className="text-sm mt-1" style={{ color: 'var(--muted)' }}>Complete these steps to kick off your project.</div>
      </div>

      <div className="rounded-xl p-6 mb-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
        <div className="text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>Your Checklist</div>
        <div className="space-y-3">
          {steps.map(step => (
            <div
              key={step.id}
              className="flex items-center gap-4 rounded-xl p-4"
              style={{
                background: step.status === 'active' ? 'rgba(27,111,212,0.08)' : 'rgba(255,255,255,0.03)',
                border: step.status === 'active' ? '1px solid rgba(27,111,212,0.4)' : '1px solid var(--border)',
              }}
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold"
                style={{
                  background: step.status === 'done' ? '#22c87a' : step.status === 'active' ? 'var(--blue)' : 'rgba(255,255,255,0.1)',
                  color: step.status === 'pending' ? 'var(--muted)' : '#fff',
                }}
              >
                {step.status === 'done' ? '✓' : step.step_number}
              </div>

              <div className="flex-1">
                <div className="text-sm font-medium" style={{ color: step.status === 'pending' ? 'var(--muted)' : '#fff' }}>
                  {step.label}
                </div>
                {step.description && (
                  <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{step.description}</div>
                )}
              </div>

              {step.action_label && step.action_url && step.status !== 'done' && (
                <a
                  href={step.action_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs px-3 py-1.5 rounded-lg flex-shrink-0 font-medium"
                  style={{
                    background: step.status === 'active' ? 'var(--blue)' : 'rgba(255,255,255,0.07)',
                    color: step.status === 'active' ? '#fff' : '#74b3ff',
                    border: '1px solid ' + (step.status === 'active' ? 'transparent' : 'rgba(27,111,212,0.3)'),
                  }}
                >
                  {step.action_label}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl p-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
        <div className="text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>Your Point of Contact</div>
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-base flex-shrink-0" style={{ background: 'var(--blue)' }}>
            WK
          </div>
          <div>
            <div className="font-medium text-white">Will Kapic</div>
            <div className="text-sm mt-0.5" style={{ color: 'var(--muted)' }}>Founder, Kapic Media</div>
            <a href="mailto:will@kapicmedia.com" className="text-sm mt-1 block" style={{ color: '#74b3ff' }}>
              will@kapicmedia.com
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
