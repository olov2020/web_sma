import { Agent } from "../Agent";

export class SlimeMouldAlgorithm {
  agents: Agent[];
  iterations: number;
  maxIterations: number;
  bestFitness: number;
  target: [number, number];

  constructor(agentsCount: number, maxIterations: number, target: [number, number] = [0.5, 0.5]) {
    this.agents = Array(agentsCount)
      .fill(0)
      .map(() => new Agent(this.generateRandomPosition(), Infinity));
    this.iterations = 0;
    this.maxIterations = maxIterations;
    this.bestFitness = Infinity;
    this.target = target;
  }

  generateRandomPosition(): [number, number] {
    return [Math.random(), Math.random()];
  }

  calculateNewPosition(currentPosition: [number, number]): [number, number] {
    return currentPosition.map((coord) => {
      const step = (Math.random() - 0.5) * 0.1;
      return Math.max(0, Math.min(1, coord + step));
    }) as [number, number];
  }

  evaluateFitness(position: [number, number]): number {
    return Math.sqrt(
      position.reduce((sum, coord, i) => sum + (coord - this.target[i]) ** 2, 0)
    );
  }

  run(): number[] {
    const fitnessHistory: number[] = [];
    while (this.iterations < this.maxIterations) {
      let currentBestFitness = Infinity;
      this.agents.forEach((agent) => {
        const newPosition = this.calculateNewPosition(agent.position as [number, number]);
        agent.move(newPosition);
        const newFitness = this.evaluateFitness(newPosition);
        agent.evaluateFitness(newFitness);
        if (newFitness < currentBestFitness) {
          currentBestFitness = newFitness;
        }
      });
      fitnessHistory.push(currentBestFitness);
      this.iterations++;
      if (currentBestFitness < 0.01) break;
    }
    return fitnessHistory;
  }
}
