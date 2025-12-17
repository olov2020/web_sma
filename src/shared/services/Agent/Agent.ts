export class Agent {
  position: [number, number];
  fitness: number;

  constructor(position: [number, number], fitness: number) {
    this.position = position;
    this.fitness = fitness;
  }

  move(newPosition: [number, number]) {
    this.position = newPosition;
  }

  evaluateFitness(newFitness: number) {
    this.fitness = newFitness;
  }
}
