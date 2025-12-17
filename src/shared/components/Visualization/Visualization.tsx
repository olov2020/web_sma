import React, { useEffect, useRef } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart, registerables } from 'chart.js';

// Регистрируем все необходимые компоненты Chart.js
Chart.register(...registerables);

interface VisualizationProps {
  data: number[];
  key?: string; // Добавляем ключ для принудительного пересоздания компонента
}

const Visualization: React.FC<VisualizationProps> = ({ data, key }) => {
  const chartRef = useRef<Chart<'line', number[], unknown> | null>(null);

  // Очистка графика при размонтировании или изменении данных
  useEffect(() => {
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [data, key]);

  const chartData = {
    labels: data.map((_, index) => index.toString()),
    datasets: [
      {
        label: 'Fitness over iterations',
        data: data,
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.4,
      },
    ],
  };

  return (
    <div style={{ width: '100%', height: '400px' }}>
      <Line
        key={key} // Принудительное пересоздание компонента при изменении ключа
        ref={chartRef}
        data={chartData}
        options={{
          responsive: true,
          maintainAspectRatio: false,
        }}
      />
    </div>
  );
};

export default Visualization;
