import React from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Layers,
  ArrowRight,
  Activity,
  Flame
} from 'lucide-react';
import { useScanContext } from '../context/ScanContext';

export default function ExecutiveSecuritySummary({ setActivePage }) {
  const { allTimeAnalytics, scans } = useScanContext();

  const totalScans = allTimeAnalytics?.total_scans ?? (scans || []).length;
  const totalUnique = allTimeAnalytics?.total_unique_findings ?? 0;
  const totalOccurrences = allTimeAnalytics?.total_occurrences ?? totalUnique;
  const resolvedCount = allTimeAnalytics?.resolved_findings ?? 0;
  const unresolvedCount = allTimeAnalytics?.unresolved_findings ?? 0;

  const exec = allTimeAnalytics?.executive_summary || {};
  const threatLevel = exec.threat_level || (unresolvedCount > 0 ? 'ELEVATED RISK' : 'SECURED');
  const openCritical = exec.open_critical ?? 0;
  const openHigh = exec.open_high ?? 0;
  const resolutionRate = exec.resolution_rate ?? (totalUnique > 0 ? Math.round((resolvedCount / totalUnique) * 100) : 0);
  const topVector = exec.top_attack_vector || 'None';
  const impactedEndpoints = exec.unique_endpoints_impacted ?? 0;

  const getThreatBadge = (level) => {
    switch (level) {
      case 'CRITICAL EXPOSURE':
        return {
          bg: 'rgba(255, 77, 94, 0.18)',
          border: '1px solid rgba(255, 77, 94, 0.55)',
          color: '#FF4D5E',
          glow: '0 0 16px rgba(255, 77, 94, 0.35)',
          icon: ShieldAlert,
          desc: 'Immediate remediation required for open critical vulnerabilities.',
        };
      case 'ELEVATED RISK':
        return {
          bg: 'rgba(255, 138, 31, 0.18)',
          border: '1px solid rgba(255, 138, 31, 0.55)',
          color: '#FF8A1F',
          glow: '0 0 16px rgba(255, 138, 31, 0.35)',
          icon: AlertTriangle,
          desc: 'High-severity authorization or authentication flaws detected.',
        };
      case 'MODERATE RISK':
        return {
          bg: 'rgba(255, 210, 31, 0.18)',
          border: '1px solid rgba(255, 210, 31, 0.55)',
          color: '#FFD21F',
          glow: '0 0 16px rgba(255, 210, 31, 0.35)',
          icon: Activity,
          desc: 'Medium/Low findings pending verification.',
        };
      case 'SECURED':
      default:
        return {
          bg: 'rgba(34, 197, 94, 0.18)',
          border: '1px solid rgba(34, 197, 94, 0.55)',
          color: '#22C55E',
          glow: '0 0 16px rgba(34, 197, 94, 0.35)',
          icon: ShieldCheck,
          desc: totalScans > 0 ? 'All discovered vulnerabilities verified resolved.' : 'Ready for security audit.',
        };
    }
  };

  const badge = getThreatBadge(threatLevel);
  const BadgeIcon = badge.icon;

  return (
    <div
      className="cyber-card"
      style={{
        padding: '20px 24px',
        background: 'linear-gradient(135deg, rgba(7, 24, 43, 0.95) 0%, rgba(4, 14, 28, 0.98) 100%)',
        border: '1px solid rgba(0, 229, 255, 0.25)',
        borderRadius: '12px',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(0, 229, 255, 0.08)',
      }}
    >
      {/* Top accent line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, #00E5FF 0%, #3B82F6 50%, #8B5CF6 100%)',
        }}
      />

      {/* Header with Title and Threat Level */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '8px',
              background: 'rgba(0, 229, 255, 0.12)',
              border: '1.5px solid rgba(0, 229, 255, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 14px rgba(0, 229, 255, 0.3)',
              flexShrink: 0,
            }}
          >
            <Activity size={20} color="#00E5FF" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h3 style={{ fontSize: '1.02rem', fontWeight: 700, color: '#FFFFFF', margin: 0, letterSpacing: '-0.01em' }}>
                Executive API Security Summary
              </h3>
              <span
                style={{
                  padding: '2px 8px',
                  borderRadius: '6px',
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  background: 'rgba(0, 229, 255, 0.15)',
                  border: '1px solid rgba(0, 229, 255, 0.4)',
                  color: '#00E5FF',
                }}
              >
                ALL-TIME AUDIT TELEMETRY
              </span>
            </div>
            <p style={{ margin: '2px 0 0 0', color: '#8AA4C8', fontSize: '0.82rem' }}>
              Deduplicated threat posture across {totalScans} historical security audits and {totalOccurrences} probe detections.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Executive Threat Posture Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '8px',
              background: badge.bg,
              border: badge.border,
              boxShadow: badge.glow,
            }}
          >
            <BadgeIcon size={16} color={badge.color} />
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: badge.color, letterSpacing: '0.05em' }}>
              {threatLevel}
            </span>
          </div>

          {setActivePage && unresolvedCount > 0 && (
            <button
              onClick={() => setActivePage('findings')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '6px',
                background: 'rgba(255, 77, 94, 0.15)',
                border: '1px solid rgba(255, 77, 94, 0.45)',
                color: '#FF4D5E',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <span>Review Findings ({unresolvedCount})</span>
              <ArrowRight size={13} />
            </button>
          )}
        </div>
      </div>

      {/* 5 Compact Key Risk Indicators */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '12px',
          marginTop: '12px',
        }}
      >
        {/* Indicator 1: Active Criticals */}
        <div
          style={{
            padding: '12px 14px',
            borderRadius: '8px',
            background: 'rgba(2, 7, 16, 0.65)',
            border: openCritical > 0 ? '1px solid rgba(255, 77, 94, 0.45)' : '1px solid rgba(15, 47, 78, 0.6)',
            boxShadow: openCritical > 0 ? '0 0 10px rgba(255, 77, 94, 0.15)' : 'none',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.74rem', color: '#8AA4C8', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
              Active Critical Flaws
            </span>
            <ShieldAlert size={14} color={openCritical > 0 ? '#FF4D5E' : '#22C55E'} />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
            <span className="font-mono-code" style={{ fontSize: '1.4rem', fontWeight: 800, color: openCritical > 0 ? '#FF4D5E' : '#22C55E' }}>
              {openCritical}
            </span>
            <span style={{ fontSize: '0.72rem', color: openCritical > 0 ? '#FF8A1F' : '#6482A6' }}>
              {openCritical > 0 ? 'immediate action' : 'zero open'}
            </span>
          </div>
        </div>

        {/* Indicator 2: Active High Severity */}
        <div
          style={{
            padding: '12px 14px',
            borderRadius: '8px',
            background: 'rgba(2, 7, 16, 0.65)',
            border: openHigh > 0 ? '1px solid rgba(255, 138, 31, 0.45)' : '1px solid rgba(15, 47, 78, 0.6)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.74rem', color: '#8AA4C8', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
              Active High Severity
            </span>
            <AlertTriangle size={14} color={openHigh > 0 ? '#FF8A1F' : '#22C55E'} />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
            <span className="font-mono-code" style={{ fontSize: '1.4rem', fontWeight: 800, color: openHigh > 0 ? '#FF8A1F' : '#22C55E' }}>
              {openHigh}
            </span>
            <span style={{ fontSize: '0.72rem', color: '#6482A6' }}>
              unresolved
            </span>
          </div>
        </div>

        {/* Indicator 3: Resolution Velocity */}
        <div
          style={{
            padding: '12px 14px',
            borderRadius: '8px',
            background: 'rgba(2, 7, 16, 0.65)',
            border: '1px solid rgba(15, 47, 78, 0.6)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.74rem', color: '#8AA4C8', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
              Verified Resolution
            </span>
            <CheckCircle2 size={14} color="#22C55E" />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
            <span className="font-mono-code" style={{ fontSize: '1.4rem', fontWeight: 800, color: '#22C55E' }}>
              {resolutionRate}%
            </span>
            <span style={{ fontSize: '0.72rem', color: '#8AA4C8' }}>
              ({resolvedCount}/{totalUnique} fixed)
            </span>
          </div>
        </div>

        {/* Indicator 4: Top Attack Vector */}
        <div
          style={{
            padding: '12px 14px',
            borderRadius: '8px',
            background: 'rgba(2, 7, 16, 0.65)',
            border: '1px solid rgba(15, 47, 78, 0.6)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.74rem', color: '#8AA4C8', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
              Primary Attack Vector
            </span>
            <Flame size={14} color="#00E5FF" />
          </div>
          <div style={{ marginTop: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            <span className="font-mono-code" style={{ fontSize: '1rem', fontWeight: 800, color: '#00E5FF' }} title={topVector}>
              {topVector}
            </span>
          </div>
        </div>

        {/* Indicator 5: Impacted API Surface */}
        <div
          style={{
            padding: '12px 14px',
            borderRadius: '8px',
            background: 'rgba(2, 7, 16, 0.65)',
            border: '1px solid rgba(15, 47, 78, 0.6)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.74rem', color: '#8AA4C8', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
              Vulnerable Endpoints
            </span>
            <Layers size={14} color="#C084FC" />
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
            <span className="font-mono-code" style={{ fontSize: '1.4rem', fontWeight: 800, color: '#C084FC' }}>
              {impactedEndpoints}
            </span>
            <span style={{ fontSize: '0.72rem', color: '#8AA4C8' }}>
              routes impacted
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
