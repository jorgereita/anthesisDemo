import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatOptionModule } from '@angular/material/core';
import { EmissionDataService } from '../../services/emission-data.service';
import { EmissionsChartComponent } from '../emissions-chart/emissions-chart.component';
import { Emission, EmissionFilters, YearlyEmissionData } from '../../models/emission.interface';

/**
 * Main dashboard component that orchestrates data loading, filtering, and visualization
 * 
 */
@Component({
  selector: 'app-emissions-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatOptionModule,
    EmissionsChartComponent
  ],
  templateUrl: './emissions-dashboard.component.html',
  styleUrl: './emissions-dashboard.component.scss'
})
export class EmissionsDashboardComponent implements OnInit {
  allEmissions: Emission[] = [];
  filteredEmissions: Emission[] = [];
  yearlyData: YearlyEmissionData[] = [];
  loading = false;
  error: string | null = null;

  // Filter options
  countries: string[] = [];
  activities: string[] = [];
  emissionTypes: string[] = [];

  // Selected filters
  selectedCountry: string = '';
  selectedActivity: string = '';
  selectedEmissionType: string = '';

  // Statistics
  totalEmissions: number = 0;
  averageEmissions: number = 0;
  yearRange: string = '';

  constructor(private emissionDataService: EmissionDataService) {}

  ngOnInit(): void {
    this.loadEmissions();
  }

  /**
   * Loads emission data from the service
   */
  loadEmissions(): void {
    this.loading = true;
    this.error = null;

    this.emissionDataService.getEmissions().subscribe({
      next: (emissions) => {
        this.allEmissions = emissions;
        this.filteredEmissions = emissions;
        this.updateFilterOptions();
        this.updateChartData();
        this.calculateStatistics();
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load emission data. Please try again later.';
        console.error('Error loading emissions:', err);
        this.loading = false;
      }
    });
  }

  /**
   * Updates available filter options based on current data
   */
  private updateFilterOptions(): void {
    const options = this.emissionDataService.getFilterOptions(this.allEmissions);
    this.countries = options.countries;
    this.activities = options.activities;
    this.emissionTypes = options.emissionTypes;
  }

  /**
   * Applies filters to the emission data
   */
  applyFilters(): void {
    const filters: EmissionFilters = {
      country: this.selectedCountry || undefined,
      activity: this.selectedActivity || undefined,
      emission_type: this.selectedEmissionType || undefined
    };

    this.filteredEmissions = this.emissionDataService.filterEmissions(this.allEmissions, filters);
    this.updateChartData();
    this.calculateStatistics();
  }

  /**
   * Clears all filters and resets to original data
   */
  clearFilters(): void {
    this.selectedCountry = '';
    this.selectedActivity = '';
    this.selectedEmissionType = '';
    this.filteredEmissions = [...this.allEmissions];
    this.updateChartData();
    this.calculateStatistics();
  }

  /**
   * Updates the chart data based on filtered emissions
   */
  private updateChartData(): void {
    this.yearlyData = this.emissionDataService.aggregateByYear(this.filteredEmissions);
  }

  /**
   * Calculates statistics for the filtered data
   */
  private calculateStatistics(): void {
    if (this.filteredEmissions.length === 0) {
      this.totalEmissions = 0;
      this.averageEmissions = 0;
      this.yearRange = '';
      return;
    }

    this.totalEmissions = this.filteredEmissions.reduce((sum, emission) => sum + emission.emissions, 0);
    this.averageEmissions = this.totalEmissions / this.filteredEmissions.length;

    const years = this.filteredEmissions.map(e => e.year);
    const minYear = Math.min(...years);
    const maxYear = Math.max(...years);
    this.yearRange = minYear === maxYear ? `${minYear}` : `${minYear} - ${maxYear}`;
  }

  /**
   * Checks if any filters are currently active
   */
  hasActiveFilters(): boolean {
    return !!(this.selectedCountry || this.selectedActivity || this.selectedEmissionType);
  }
}

