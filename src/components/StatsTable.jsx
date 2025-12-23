import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatsTable = ({ metrics }) => {
  if (!metrics) return null;

  const isPerfect = metrics.psnr === Infinity;

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={tableStyle}>
        <thead>
          <tr style={headerRowStyle}>
            <th style={thStyle}>Metric</th>
            <th style={thStyle}>Nilai</th>
            <th style={thStyle}>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr style={rowStyle}>
            <td style={tdStyle}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600' }}>
                <TrendingDown size={18} color="#ef4444" />
                MSE
              </div>
            </td>
            <td style={{ ...tdStyle, fontWeight: '700', color: '#2667ff' }}>{metrics.mse.toFixed(4)}</td>
            <td style={tdStyle}>
              <span style={badgeStyle(metrics.mse === 0 ? 'success' : 'warning')}>{metrics.mse === 0 ? '✓ Perfect' : 'Error detected'}</span>
            </td>
          </tr>
          <tr style={rowStyle}>
            <td style={tdStyle}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600' }}>
                <TrendingUp size={18} color="#10b981" />
                PSNR
              </div>
            </td>
            <td style={{ ...tdStyle, fontWeight: '700', color: '#2667ff' }}>{isPerfect ? '∞' : `${metrics.psnr.toFixed(2)} dB`}</td>
            <td style={tdStyle}>
              <span style={badgeStyle('success')}>{isPerfect ? '✓ Infinity' : metrics.psnr > 30 ? '✓ Excellent' : 'Good'}</span>
            </td>
          </tr>
        </tbody>
      </table>

      <div style={infoBoxStyle}>
        <p style={{ margin: '0 0 8px 0', fontWeight: '600', color: '#475569' }}>📊 Interpretasi:</p>
        <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '0.85rem', color: '#64748b', lineHeight: '1.6' }}>
          <li>
            <strong>MSE = 0</strong>: Gambar identik sempurna
          </li>
          <li>
            <strong>PSNR = ∞</strong>: Tidak ada error (perfect recovery)
          </li>
          <li>
            <strong>PSNR {'>'} 30 dB</strong>: Kualitas sangat baik
          </li>
        </ul>
      </div>
    </div>
  );
};

// Styles
const tableStyle = {
  width: '100%',
  borderCollapse: 'separate',
  borderSpacing: 0,
  marginTop: '10px',
  fontSize: '0.9rem',
  borderRadius: '12px',
  overflow: 'hidden',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
};

const headerRowStyle = {
  background: 'linear-gradient(135deg, #2667ff 0%, #1a4fd9 100%)',
  color: 'white',
};

const rowStyle = {
  background: 'white',
  transition: 'all 0.2s ease',
};

const thStyle = {
  padding: '14px 16px',
  textAlign: 'left',
  fontWeight: '700',
  fontSize: '0.85rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const tdStyle = {
  padding: '14px 16px',
  borderBottom: '1px solid #e2e8f0',
  color: '#334155',
};

const badgeStyle = (type) => ({
  display: 'inline-block',
  padding: '4px 12px',
  borderRadius: '20px',
  fontSize: '0.8rem',
  fontWeight: '600',
  background: type === 'success' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
  color: 'white',
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
});

const infoBoxStyle = {
  marginTop: '16px',
  padding: '14px',
  background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
  borderRadius: '8px',
  border: '1px solid #e2e8f0',
  fontSize: '0.9rem',
};

export default StatsTable;
