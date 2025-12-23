import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

// Registrasi komponen Chart.js
ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend
);

const Histogram = ({ data, title }) => {
  if (!data) return <p>Data histogram belum tersedia</p>;

  const labels = Array.from({ length: 256 }, (_, i) => i); // Label sumbu X (0-255)

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Red',
        data: data.r,
        borderColor: 'rgb(239, 68, 68)', // Warna Merah
        backgroundColor: 'rgba(239, 68, 68, 0.5)',
        borderWidth: 1,
        pointRadius: 0, // Hilangkan titik biar garisnya halus
      },
      {
        label: 'Green',
        data: data.g,
        borderColor: 'rgb(34, 197, 94)', // Warna Hijau
        borderWidth: 1,
        pointRadius: 0,
      },
      {
        label: 'Blue',
        data: data.b,
        borderColor: 'rgb(59, 130, 246)', // Warna Biru
        borderWidth: 1,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: title },
    },
    scales: {
      x: { display: true, title: { display: true, text: 'Nilai Pixel (0-255)' } },
      y: { display: true, beginAtZero: true }
    }
  };

  return (
    <div style={{ background: 'white', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
      <Line data={chartData} options={options} />
    </div>
  );
};

export default Histogram;