import React, { useState, useEffect } from 'react';
import {
  useStationCongestion,
  useOdptOperators,
  useOperatorMapStations,
  useNetworkServiceStatus,
  translateOdptStatus
} from './hooks/useOverpassStation';
import {
  FacilityIcon,
  stripEmojiPrefix,
  getTransitAccentColor
} from './data/facilityIcons';

const BUSY_META = {
  busy: { key: 'busy', label: 'BUSY HUB', barWidth: '92%' },
  normal: { key: 'normal', label: 'MODERATE', barWidth: '58%' },
  quiet: { key: 'quiet', label: 'QUIET', barWidth: '28%' }
};

const getStatusSeverity = (status = '', text = '') => {
  const combined = `${status} ${text}`;
  if (combined.includes('見合わせ') || combined.includes('運休') || /suspend/i.test(combined)) {
    return 'suspended';
  }
  if (combined.includes('遅延') || /delay/i.test(combined)) {
    return 'delayed';
  }
  return 'normal';
};

export default function StationDetail({
  operator,
  name,
  availableOperators = ['JR-East'],
  onSelectOperator,
  onSelectStationFeature
}) {
  const [browseOperator, setBrowseOperator] = useState(operator || 'JR-East');
  const stationKey = (name || 'tokyo').toLowerCase();

  useEffect(() => {
    if (operator) setBrowseOperator(operator);
  }, [operator]);

  const { data: station, isLoading, error } = useStationCongestion(stationKey, operator || 'JR-East');
  const { data: operators = [] } = useOdptOperators();
  const { data: networkStatus = [] } = useNetworkServiceStatus();
  const { data: mapStationsGeo, isLoading: loadingDirectory } = useOperatorMapStations(browseOperator);

  const activeAlerts = (networkStatus || []).filter((line) => {
    const msg = `${line.status || ''} ${line.text || ''}`;
    return msg.trim() && !msg.includes('平常') && !/normal/i.test(msg);
  });

  const directoryFeatures = (mapStationsGeo?.features || [])
    .filter((f) => f.properties?.passengers_per_day)
    .sort((a, b) => (b.properties.passengers_per_day || 0) - (a.properties.passengers_per_day || 0))
    .slice(0, 12);

  const maxRankedPassengers = directoryFeatures[0]?.properties?.passengers_per_day || 1;

  if (isLoading) {
    return (
      <div className="intel-state-box">
        <FacilityIcon iconKey="intel" size={16} strokeWidth={2.2} style={{ color: '#38bdf8' }} />
        <span>Loading live ODPT intel for {name}...</span>
      </div>
    );
  }

  if (error || !station) {
    return (
      <div className="intel-state-box error">
        <FacilityIcon iconKey="crowded" size={16} strokeWidth={2.2} />
        <span>Could not load ODPT intel for {name}.</span>
      </div>
    );
  }

  const congestion = station.congestion || {};
  const busyMeta = BUSY_META[congestion.busy_level] || BUSY_META.normal;
  const delayMin = congestion.live_delay_minutes || 0;
  const serviceList = station.service_status || [];

  return (
    <div className="intel-stack">
      {/* Station Header & Multi-Operator Hub Switcher */}
      <div className="intel-card intel-hero-card">
        <div className="intel-hero-top">
          <div style={{ minWidth: 0 }}>
            <div className="intel-station-title">
              <span>{station.name?.en || name}</span>
              {station.name?.ja && <span className="intel-station-ja">{station.name.ja}</span>}
            </div>
            <div className="intel-station-sub">
              <span className="search-op-tag">{station.operator?.name || operator}</span>
              <span className={`data-source-badge ${station.isLive ? 'live' : 'demo'}`}>
                <span className={`status-dot ${station.isLive ? 'quiet' : 'muted'}`} aria-hidden="true" />
                <span>{station.isLive ? 'LIVE ODPT' : 'DEMO'}</span>
              </span>
              {station.id && <span className="intel-station-id">{station.id}</span>}
            </div>
          </div>

          <span className={`intel-busy-badge ${busyMeta.key}`}>
            <span className={`status-dot ${busyMeta.key}`} aria-hidden="true" />
            <span>{busyMeta.label}</span>
          </span>
        </div>

        {availableOperators.length > 1 && onSelectOperator && (
          <div className="intel-carrier-row">
            <span className="intel-muted-label">Hub carrier:</span>
            <div className="intel-chip-scroll">
              {availableOperators.map((opCode) => (
                <button
                  key={opCode}
                  className={`intel-op-chip ${operator === opCode ? 'active' : ''}`}
                  onClick={() => {
                    onSelectOperator(opCode);
                    setBrowseOperator(opCode);
                  }}
                >
                  {opCode}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Passenger Survey & Live Delay Metrics */}
      <div className="intel-kpi-grid">
        <div className="intel-kpi-card accent-sky">
          <div className="intel-kpi-label">
            DAILY PASSENGERS {congestion.survey_year ? `(${congestion.survey_year})` : ''}
          </div>
          <div className="intel-kpi-value">
            {congestion.passengers_per_day != null
              ? congestion.passengers_per_day.toLocaleString()
              : 'N/A'}
          </div>
          <div className="intel-kpi-sub">
            {congestion.includes_alighting ? 'Boarding + Alighting' : 'Boarding only'}
          </div>
          <div className="intel-density-track" aria-hidden="true">
            <div className={`intel-density-fill ${busyMeta.key}`} style={{ width: busyMeta.barWidth }} />
          </div>
        </div>

        <div className={`intel-kpi-card ${delayMin > 0 ? 'accent-red' : 'accent-emerald'}`}>
          <div className="intel-kpi-label">LIVE TRAIN DELAY</div>
          <div className={`intel-kpi-value ${delayMin > 0 ? 'text-delayed' : 'text-ontime'}`}>
            {delayMin > 0 ? `+${delayMin} min avg` : '0 min (On Time)'}
          </div>
          <div className="intel-kpi-sub">
            <span className={`status-dot ${delayMin > 0 ? 'busy' : 'quiet'}`} aria-hidden="true" />
            <span>{station.railways?.length || serviceList.length || 0} connected ODPT lines</span>
          </div>
        </div>
      </div>

      {/* Station Line Operating Status */}
      <div className="intel-card">
        <div className="intel-section-head">
          <span className="intel-section-title">
            <FacilityIcon iconKey="train" size={14} strokeWidth={2.2} style={{ color: '#38bdf8' }} />
            <span>Station Line Operating Status</span>
          </span>
          <span className="intel-count-pill">{serviceList.length}</span>
        </div>

        {serviceList.length === 0 ? (
          <div className="intel-empty-text">
            No active status bulletins reported for this operator&apos;s lines.
          </div>
        ) : (
          <div className="intel-line-list">
            {serviceList.map((line, idx) => {
              const severity = getStatusSeverity(line.status, line.text);
              const translated = stripEmojiPrefix(translateOdptStatus(line.status, line.railway));
              const accent =
                severity === 'suspended'
                  ? '#ef4444'
                  : severity === 'delayed'
                  ? '#f59e0b'
                  : getTransitAccentColor(translated) || '#10b981';

              return (
                <div
                  key={line.railway || idx}
                  className={`intel-line-row ${severity}`}
                  style={{ borderLeftColor: accent }}
                >
                  <div className="intel-line-headline">
                    {severity === 'normal' ? (
                      <span className="status-dot quiet" aria-hidden="true" />
                    ) : (
                      <FacilityIcon
                        iconKey="crowded"
                        size={13}
                        strokeWidth={2.3}
                        style={{ color: severity === 'suspended' ? '#f87171' : '#fbbf24' }}
                      />
                    )}
                    <span>{translated}</span>
                  </div>
                  {line.text && <div className="intel-line-detail">{line.text}</div>}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Greater Tokyo Network-Wide Active ODPT Alerts */}
      <div className="intel-card">
        <div className="intel-section-head">
          <span className="intel-section-title" style={{ color: activeAlerts.length > 0 ? '#fbbf24' : '#a7f3d0' }}>
            <FacilityIcon
              iconKey={activeAlerts.length > 0 ? 'crowded' : 'check'}
              size={14}
              strokeWidth={2.3}
            />
            <span>Greater Tokyo Network Alerts</span>
          </span>
          <span className={`intel-count-pill ${activeAlerts.length > 0 ? 'warn' : 'ok'}`}>
            {activeAlerts.length} Active
          </span>
        </div>

        {activeAlerts.length === 0 ? (
          <div className="intel-all-clear">
            <span className="status-dot quiet" aria-hidden="true" />
            <span>All reporting ODPT lines across Tokyo are running normally.</span>
          </div>
        ) : (
          <div className="intel-alerts-scroll">
            {activeAlerts.slice(0, 8).map((line, idx) => {
              const cleanLine = (line.railway || 'Line')
                .replace(/^odpt\.Railway:/i, '')
                .replace(/\./g, ' • ');
              return (
                <div key={line.railway || idx} className="intel-alert-row">
                  <strong className="intel-alert-line">{cleanLine}</strong>
                  <span className="intel-alert-msg">{line.text || line.status}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 8-Operator Busyness Explorer */}
      <div className="intel-card">
        <div className="intel-section-head" style={{ marginBottom: '8px' }}>
          <span className="intel-section-title">
            <FacilityIcon iconKey="intel" size={14} strokeWidth={2.2} style={{ color: '#38bdf8' }} />
            <span>ODPT Operator Congestion Rankings</span>
          </span>
          {onSelectStationFeature && (
            <span className="intel-muted-label">Tap to jump</span>
          )}
        </div>

        <div className="intel-chip-scroll" style={{ marginBottom: '9px' }}>
          {operators.map((op) => (
            <button
              key={op.code}
              className={`intel-op-chip ${browseOperator === op.code ? 'active' : ''}`}
              onClick={() => setBrowseOperator(op.code)}
            >
              {op.name}
            </button>
          ))}
        </div>

        {loadingDirectory ? (
          <div className="intel-empty-text">Loading {browseOperator} passenger rankings...</div>
        ) : directoryFeatures.length === 0 ? (
          <div className="intel-empty-text">No passenger survey rankings available for {browseOperator}.</div>
        ) : (
          <div className="intel-rankings-grid">
            {directoryFeatures.map((feat, idx) => {
              const p = feat.properties;
              const level = BUSY_META[p.busy_level] ? p.busy_level : 'normal';
              const pct = Math.max(12, Math.round((p.passengers_per_day / maxRankedPassengers) * 100));
              const isCurrent =
                (p.name || '').toLowerCase() === stationKey && p.operator === operator;

              return (
                <button
                  key={`${p.operator}-${p.name}`}
                  type="button"
                  className={`intel-rank-card ${level} ${isCurrent ? 'current' : ''}`}
                  onClick={() =>
  onSelectStationFeature?.({
    ...feat,
    properties: {
      operator: browseOperator,
      ...feat.properties
    }
  })
}
                  title={onSelectStationFeature ? `Jump 3D map to ${p.name_en || p.name}` : undefined}
                >
                  <div className="intel-rank-top">
                    <span className="intel-rank-num">#{idx + 1}</span>
                    <div style={{ minWidth: 0, flex: 1, textAlign: 'left' }}>
                      <div className="intel-rank-name">
                        {p.name_en || p.name}
                        {p.name_ja && <span className="intel-rank-ja">{p.name_ja}</span>}
                      </div>
                      <div className="intel-rank-count">
                        {p.passengers_per_day.toLocaleString()}/day
                      </div>
                    </div>
                    <span className={`intel-rank-pill ${level}`}>
                      <span className={`status-dot ${level}`} aria-hidden="true" />
                      <span>{level}</span>
                    </span>
                  </div>
                  <div className="intel-rank-bar-track" aria-hidden="true">
                    <div className={`intel-rank-bar-fill ${level}`} style={{ width: `${pct}%` }} />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Backend Architecture Notes */}
      {station.notes?.length > 0 && (
        <div className="intel-notes-box">
          {station.notes.map((n, idx) => (
            <div key={idx}>• {n}</div>
          ))}
        </div>
      )}
    </div>
  );
}