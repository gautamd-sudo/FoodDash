import { Injectable, Logger } from '@nestjs/common';

export interface DriverScoreFactors {
  distanceKm: number;
  etaMinutes: number;
  rating: number;         // e.g. 0 to 5
  acceptanceRate: number; // e.g. 0 to 100
  workload: number;       // active orders
}

export interface ScoredDriver {
  driverId: string;
  score: number;
  factors: DriverScoreFactors;
}

@Injectable()
export class DispatchScoringService {
  private readonly logger = new Logger(DispatchScoringService.name);

  // Configurable weights
  private weights = {
    distance: 20,       // lower is better
    eta: 30,            // lower is better
    rating: 20,         // higher is better
    acceptanceRate: 15, // higher is better
    workload: 15,       // lower is better
  };

  constructor() {}

  /**
   * Evaluates and scores an array of candidate drivers.
   * Higher score is better.
   */
  scoreDrivers(candidates: { driverId: string; factors: DriverScoreFactors }[]): ScoredDriver[] {
    if (!candidates.length) return [];

    // Normalize factors (find max/min to scale 0-1)
    const maxDistance = Math.max(...candidates.map(c => c.factors.distanceKm), 1);
    const maxEta = Math.max(...candidates.map(c => c.factors.etaMinutes), 1);
    const maxWorkload = Math.max(...candidates.map(c => c.factors.workload), 1);

    const scored = candidates.map(candidate => {
      const f = candidate.factors;
      
      // Normalized values (0 to 1)
      // For metrics where lower is better, we invert them: (1 - val/max)
      const normDistance = 1 - (f.distanceKm / maxDistance);
      const normEta = 1 - (f.etaMinutes / maxEta);
      const normWorkload = 1 - (f.workload / maxWorkload);
      
      // For rating and acceptance rate, they have fixed max (5 and 100)
      const normRating = f.rating / 5;
      const normAcceptance = f.acceptanceRate / 100;

      // Calculate weighted score (out of 100)
      const score = 
        (normDistance * this.weights.distance) +
        (normEta * this.weights.eta) +
        (normRating * this.weights.rating) +
        (normAcceptance * this.weights.acceptanceRate) +
        (normWorkload * this.weights.workload);

      return {
        driverId: candidate.driverId,
        score,
        factors: f
      };
    });

    // Sort descending by score
    return scored.sort((a, b) => b.score - a.score);
  }
}
