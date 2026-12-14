import React, { useState } from 'react';
import {
  useStationCongestion,
  useOdptOperators,
  useOperatorMapStations,
  useNetworkServiceStatus,
  translateOdptStatus
} from './hooks/useOverpassStation';

const BUSY_COLORS = {
  busy: { bg: 'rgba(220, 38, 38, 0.22)', border: '#f87171', text: '#fecaca', label: '🔴 BUSY HUB' },
  normal: { bg: 'rgba(245, 158, 11, 0.22)', border: '#fbbf24', text: '#fde68a', label: '🟡 MODERATE' },
  quiet: { bg: 'rgba(16, 185, 129, 0.22)', border: '#34d399', text: '#a7f3d0', label: '🟢 QUIET' }
};

export default function StationDetail({ operator, name, availableOperators = ['JR-East'], onSelectOperator }) {
  const [browseOperator, setBrowseOperator] = useState(operator || 'JR-East');
  const stationKey = (name || 'tokyo').toLowerCase();

  const { data: station, isLoading, error } = useStationCongestion(stationKey, operator || 'JR-East');
  const { data: operators = [] } = useOdptOperators();
  const { data: networkStatus = [] } = useNetworkServiceStatus();
  const { data: mapStationsGeo, isLoading: loadingDirectory } = useOperatorMapStations(browseOperator);

  const activeAlerts = networkStatus.filter((line) => {
    const msg = `${line.status || ''} ${line.text || ''}`;
    return msg.trim() && !msg.includes('平常') && !/normal/i.test(msg);
  });

  const directoryFeatures = (mapStationsGeo?.features || [])
    .filter((f) => f.properties?.passengers_per_day)
    .sort((a, b) => (b.properties.passengers_per_day || 0) - (a.properties.passengers_per_day || 0))
    .slice(0, 12);

  if (isLoading) return <p style={{ color: '#94a3b8' }}>Loading live ODPT intel for {name}...</p>;
  if (error || !station) return <p style={{ color: '#f87171' }}>Could not load ODPT intel for {name}.</p>;

  const { congestion } = station;
  const busyMeta = BUSY_COLORS[congestion.busy_level] || BUSY_COLORS.normal;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.84rem' }}>
      {/* Station Header & Multi-Operator Hub Switcher */}
      <div style={{ background: '#1e293b', padding: '12px 14px', borderRadius: '14px', border: '1px solid #334155' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.08rem', color: '#f8fafc' }}>
              {station.name.en} {station.name.ja ? `(${station.name.ja})` : ''}
            </h3>
            <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
              Operator: <strong style={{ color: '#38bdf8' }}>{station.operator?.name || operator}</strong> • {station.id}
            </span>
          </div>
          <span style={{
            background: busyMeta.bg,
            border: `1.5px solid ${busyMeta.border}`,
            color: busyMeta.text,
            padding: '4px 10px',
            borderRadius: '999px',
            fontSize: '0.73rem',
            fontWeight: 900
          }}>
            {busyMeta.label}
          </span>
        </div>

        {availableOperators.length > 1 && onSelectOperator && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 700 }}>Switch hub carrier:</span>
            {availableOperators.map((opCode) => (
              <button
                key={opCode}
                onClick={() => {
                  onSelectOperator(opCode);
                  setBrowseOperator(opCode);
                }}
                style={{
                  background: operator === opCode ? '#0284c7' : '#0f172a',
                  color: '#ffffff',
                  border: `1.5px solid ${operator === opCode ? '#7dd3fc' : '#475569'}`,
                  padding: '4px 10px',
                  borderRadius: '999px',
                  fontSize: '0.73rem',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                {opCode}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Passenger Survey & Live Delay Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px' }}>
        <div style={{ background: '#1e293b', padding: '10px 12px', borderRadius: '12px', borderLeft: '4px solid #38bdf8' }}>
          <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700 }}>DAILY PASSENGERS ({congestion.survey_year})</div>
          <div style={{ fontSize: '1.05rem', fontWeight: 900, color: '#ffffff', marginTop: '2px' }}>
            {congestion.passengers_per_day.toLocaleString()}
          </div>
          <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>
            {congestion.includes_alighting ? 'Boarding + Alighting' : 'Boarding only'}
          </div>
        </div>

        <div style={{
          background: '#1e293b',
          padding: '10px 12px',
          borderRadius: '12px',
          borderLeft: `4px solid ${(congestion.live_delay_minutes || 0) > 0 ? '#ef4444' : '#10b981'}`
        }}>
          <div style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 700 }}>LIVE TRAIN DELAY</div>
          <div style={{ fontSize: '1.05rem', fontWeight: 900, color: (congestion.live_delay_minutes || 0) > 0 ? '#fca5a5' : '#6ee7b7', marginTop: '2px' }}>
            {(congestion.live_delay_minutes || 0) > 0 ? `+${congestion.live_delay_minutes} min avg` : '0 min (On Time)'}
          </div>
          <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>
            {station.railways?.length || 0} connected ODPT lines
          </div>
        </div>
      </div>

      {/* Station Line Statuses */}
      <div style={{ background: '#1e293b', padding: '10px 14px', borderRadius: '12px' }}>
        <strong style={{ color: '#e2e8f0', display: 'block', marginBottom: '6px' }}>🚆 Station Line Operating Status</strong>
        {station.service_status.length === 0 ? (
          <div style={{ color: '#94a3b8', fontSize: '0.76rem' }}>No active status bulletins reported for this operator&apos;s lines.</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {station.service_status.map((line) => (
              <div key={line.railway} style={{ background: '#0f172a', padding: '7px 10px', borderRadius: '8px', fontSize: '0.77rem' }}>
                <div style={{ fontWeight: 800, color: '#38bdf8' }}>{translateOdptStatus(line.status, line.railway)}</div>
                {line.text && <div style={{ color: '#cbd5e1', marginTop: '2px' }}>{line.text}</div>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Network-Wide Active ODPT Alerts (/api/v1/service-status) */}
      <div style={{ background: '#1e293b', padding: '10px 14px', borderRadius: '12px' }}>
        <strong style={{ color: '#fbbf24', display: 'block', marginBottom: '6px' }}>
          🌐 Greater Tokyo Network Alerts ({activeAlerts.length} Active)
        </strong>
        {activeAlerts.length === 0 ? (
          <div style={{ color: '#6ee7b7', fontSize: '0.76rem' }}>🟢 All reporting ODPT lines across Tokyo are running normally.</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', maxHeight: '130px', overflowY: 'auto' }}>
            {activeAlerts.slice(0, 8).map((line) => (
              <div key={line.railway} style={{ background: '#0f172a', padding: '6px 10px', borderRadius: '8px', fontSize: '0.75rem', borderLeft: '3px solid #f59e0b' }}>
                <strong style={{ color: '#fde68a' }}>{line.railway.replace('odpt.Railway:', '')}</strong>: {line.text || line.status}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 8-Operator Busyness Explorer (/api/v1/operators + /api/v1/map/stations) */}
      <div style={{ background: '#1e293b', padding: '10px 14px', borderRadius: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '6px' }}>
          <strong style={{ color: '#38bdf8' }}>🏢 ODPT Operator Congestion Rankings</strong>
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            {operators.map((op) => (
              <button
                key={op.code}
                onClick={() => setBrowseOperator(op.code)}
                style={{
                  background: browseOperator === op.code ? '#2563eb' : '#0f172a',
                  color: '#f8fafc',
                  border: `1px solid ${browseOperator === op.code ? '#93c5fd' : '#334155'}`,
                  padding: '2px 8px',
                  borderRadius: '999px',
                  fontSize: '0.69rem',
                  fontWeight: 800,
                  cursor: 'pointer'
                }}
              >
                {op.name}
              </button>
            ))}
          </div>
        </div>

        {loadingDirectory ? (
          <div style={{ color: '#94a3b8', fontSize: '0.75rem' }}>Loading {browseOperator} passenger rankings...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))', gap: '6px' }}>
            {directoryFeatures.map((feat) => {
              const p = feat.properties;
              const badge = BUSY_COLORS[p.busy_level] || BUSY_COLORS.normal;
              return (
                <div
                  key={`${p.operator}-${p.name}`}
                  style={{
                    background: '#0f172a',
                    padding: '6px 9px',
                    borderRadius: '8px',
                    borderLeft: `3px solid ${badge.border}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 800, color: '#f8fafc', fontSize: '0.76rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {p.name_en || p.name} {p.name_ja ? `(${p.name_ja})` : ''}
                    </div>
                    <div style={{ fontSize: '0.67rem', color: '#94a3b8' }}>
                      {p.passengers_per_day.toLocaleString()}/day
                    </div>
                  </div>
                  <span style={{ color: badge.text, fontSize: '0.66rem', fontWeight: 900, textTransform: 'uppercase' }}>
                    {p.busy_level}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Backend Architecture Notes */}
      {station.notes?.length > 0 && (
        <div style={{ fontSize: '0.71rem', color: '#94a3b8', lineHeight: 1.4 }}>
          {station.notes.map((n, idx) => (
            <div key={idx}>• {n}</div>
          ))}
        </div>
      )}
    </div>
  );
}