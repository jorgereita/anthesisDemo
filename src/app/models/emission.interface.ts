/**
 * Interface representing a single greenhouse gas emission record
 */
export interface Emission {
  /** The year when the emission occurred */
  year: number;
  /** The amount of emissions in metric tons */
  emissions: number;
  /** The type of emission (e.g., CO2, N2O, CH4) */
  emission_type: string;
  /** The country where the emission occurred */
  country: string;
  /** The activity that generated the emission */
  activity: string;
}

/**
 * Interface for filter options used in the emissions dashboard
 */
export interface EmissionFilters {
  /** Optional country filter */
  country?: string;
  /** Optional activity filter */
  activity?: string;
  /** Optional emission type filter */
  emission_type?: string;
}

/**
 * Interface for aggregated emission data by year
 */
export interface YearlyEmissionData {
  /** The year */
  year: number;
  /** Total emissions for that year */
  totalEmissions: number;
  /** Breakdown by emission type */
  byType: { [key: string]: number };
}

