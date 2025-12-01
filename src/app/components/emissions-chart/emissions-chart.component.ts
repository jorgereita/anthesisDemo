import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ChartConfiguration, ChartData, ChartDataset, ChartType, registerables } from 'chart.js';
import { BaseChartDirective, NgChartsModule } from 'ng2-charts';
import { YearlyEmissionData } from '../../models/emission.interface';
import { Chart } from 'chart.js';

// Register Chart.js components
Chart.register(...registerables);


@Component({
  selector: 'app-emissions-chart',
  standalone: true,
  imports: [NgChartsModule],
  templateUrl: './emissions-chart.component.html',
  styleUrl: './emissions-chart.component.scss'
})
export class EmissionsChartComponent implements OnChanges {
  @Input() yearlyData: YearlyEmissionData[] = [];

  public chartType: ChartType = 'line';
  public chartData: ChartData<'line'> = {
    labels: [],
    datasets: []
  };

  public chartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      },
      title: {
        display: true,
        text: 'Annual Greenhouse Gas Emissions Over Time'
      },
      tooltip: {
        mode: 'index',
        intersect: false
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Year'
        }
      },
      y: {
        title: {
          display: true,
          text: 'Emissions (Metric Tons)'
        },
        beginAtZero: true
      }
    }
  };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['yearlyData'] && this.yearlyData.length > 0) {
      this.updateChartData();
    }
  }

  /**
   * Updates the chart data based on the yearly emission data
   */
  private updateChartData(): void {
    const labels = this.yearlyData.map(data => data.year.toString());
    const totalEmissions = this.yearlyData.map(data => data.totalEmissions);

    // Get all unique emission types
    const emissionTypes = new Set<string>();
    this.yearlyData.forEach(data => {
      Object.keys(data.byType).forEach(type => emissionTypes.add(type));
    });

    // Create datasets for each emission type
    const datasets: ChartDataset<'line'>[] = Array.from(emissionTypes).map((type, index) => {
      const colors = [
        'rgba(75, 192, 192, 0.6)',
        'rgba(255, 99, 132, 0.6)',
        'rgba(54, 162, 235, 0.6)',
        'rgba(255, 206, 86, 0.6)',
        'rgba(153, 102, 255, 0.6)'
      ];
      return {
        label: type,
        data: this.yearlyData.map(data => data.byType[type] || 0),
        borderColor: colors[index % colors.length],
        backgroundColor: colors[index % colors.length].replace('0.6', '0.2'),
        tension: 0.1,
        fill: false
      };
    });

    // Add total emissions dataset
    datasets.push({
      label: 'Total Emissions',
      data: totalEmissions,
      borderColor: 'rgba(0, 0, 0, 0.8)',
      backgroundColor: 'rgba(0, 0, 0, 0.1)',
      borderWidth: 3,
      tension: 0.1,
      fill: false
    });

    this.chartData = {
      labels,
      datasets
    };
  }
}

