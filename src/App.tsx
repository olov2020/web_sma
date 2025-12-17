import React, { useState } from 'react';
import { SlimeMouldAlgorithm } from './shared/services/SlimeMouldAlgorithm';
import Visualization from './shared/components/Visualization/Visualization';

const App: React.FC = () => {
  const [agentsCount, setAgentsCount] = useState<number>(10);
  const [maxIterations, setMaxIterations] = useState<number>(100);
  const [target, setTarget] = useState<[number, number]>([0.5, 0.5]);
  const [fitnessData, setFitnessData] = useState<number[]>([]);
  const [agentsPositions, setAgentsPositions] = useState<number[][]>([]);
  const [renderKey, setRenderKey] = useState<string>('0'); // Ключ для принудительного перерендера

  const runAlgorithm = () => {
    setFitnessData([]); // Сбрасываем данные
    const algorithm = new SlimeMouldAlgorithm(agentsCount, maxIterations, target);
    const history = algorithm.run();
    setFitnessData(history);
    setAgentsPositions(algorithm.agents.map((agent) => agent.position));
    setRenderKey(Date.now().toString()); // Обновляем ключ для принудительного перерендера
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      {/* Интерфейс управления параметрами */}
      <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h3>Параметры алгоритма:</h3>
        <div style={{ marginBottom: '10px' }}>
          <label>
            Количество агентов:
            <input
              type="number"
              value={agentsCount}
              onChange={(e) => setAgentsCount(Number(e.target.value))}
              min="1"
              style={{ marginLeft: '10px' }}
            />
          </label>
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>
            Максимальное количество итераций:
            <input
              type="number"
              value={maxIterations}
              onChange={(e) => setMaxIterations(Number(e.target.value))}
              min="1"
              style={{ marginLeft: '10px' }}
            />
          </label>
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>
            Целевая точка (X, Y):
            <input
              type="text"
              value={target.join(', ')}
              onChange={(e) => {
                const [x, y] = e.target.value.split(',').map(Number);
                if (!isNaN(x) && !isNaN(y)) setTarget([x, y]);
              }}
              style={{ marginLeft: '10px', width: '100px' }}
            />
          </label>
        </div>
        <button onClick={runAlgorithm} style={{ padding: '8px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
          Запустить алгоритм
        </button>
      </div>

      {/* Отображение исходных данных */}
      {agentsPositions.length > 0 && (
        <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
          <h3>Исходные данные:</h3>
          <p><strong>Целевая точка:</strong> [{target[0]}, {target[1]}]</p>
          <p><strong>Позиции агентов:</strong></p>
          <ul>
            {agentsPositions.map((position, index) => (
              <li key={index}>
                Агент {index + 1}: [{position[0].toFixed(2)}, {position[1].toFixed(2)}]
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Визуализация */}
      {fitnessData.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h3>График приспособленности:</h3>
          <Visualization data={fitnessData} key={renderKey} />
        </div>
      )}
    </div>
  );
};

export default App;
