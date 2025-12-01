import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';
import { Emission, EmissionFilters, YearlyEmissionData } from '../models/emission.interface';

/**
 * Service responsible for loading and processing emission data
 */
@Injectable({
  providedIn: 'root'
})
export class EmissionDataService {
  private readonly dataPath = 'assets/emissions-data.json';

  constructor(private http: HttpClient) {}

  /**
   * Loads emission data from the JSON file
   * @returns Observable of emission array
   */
  getEmissions(): Observable<Emission[]> {
    return this.http.get<Emission[]>(this.dataPath);
  }

  /**
   * Filters emissions based on provided criteria
   * @param emissions - Array of emissions to filter
   * @param filters - Filter criteria
   * @returns Filtered array of emissions
   */
  filterEmissions(emissions: Emission[], filters: EmissionFilters): Emission[] {
    return emissions.filter(emission => {
      if (filters.country && emission.country !== filters.country) {
        return false;
      }
      if (filters.activity && emission.activity !== filters.activity) {
        return false;
      }
      if (filters.emission_type && emission.emission_type !== filters.emission_type) {
        return false;
      }
      return true;
    });
  }

  /**
   * Aggregates emissions by year for time-series visualization
   * @param emissions - Array of emissions to aggregate
   * @returns Array of yearly emission data
   */
  aggregateByYear(emissions: Emission[]): YearlyEmissionData[] {
    const yearMap = new Map<number, YearlyEmissionData>();

    emissions.forEach(emission => {
      if (!yearMap.has(emission.year)) {
        yearMap.set(emission.year, {
          year: emission.year,
          totalEmissions: 0,
          byType: {}
        });
      }
      const yearData = yearMap.get(emission.year)!;
      yearData.totalEmissions += emission.emissions;

      if (!yearData.byType[emission.emission_type]) {
        yearData.byType[emission.emission_type] = 0;
      }
      yearData.byType[emission.emission_type] += emission.emissions;
    });

    return Array.from(yearMap.values()).sort((a, b) => a.year - b.year);
  }

  /**
   * Gets unique values for filter dropdowns
   * @param emissions - Array of emissions
   * @returns Object containing arrays of unique values
   */
  getFilterOptions(emissions: Emission[]): {
    countries: string[];
    activities: string[];
    emissionTypes: string[];
  } {
    const countries = new Set<string>();
    const activities = new Set<string>();
    const emissionTypes = new Set<string>();

    emissions.forEach(emission => {
      countries.add(emission.country);
      activities.add(emission.activity);
      emissionTypes.add(emission.emission_type);
    });
    return {
      countries: Array.from(countries).sort(),
      activities: Array.from(activities).sort(),
      emissionTypes: Array.from(emissionTypes).sort()
    };
  }
}

