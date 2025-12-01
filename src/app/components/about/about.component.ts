import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { EmissionDataService } from '../../services/emission-data.service';
import { YearlyEmissionData } from '../../models/emission.interface';
import { Chart } from 'chart.js';

/**
 * About component displaying profile information and chart download functionality
 */
@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatChipsModule
  ],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('staggerFadeIn', [
      transition(':enter', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(10px)' }),
          stagger(100, [
            animate('400ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class AboutComponent implements OnInit {
  profile = {
    name: 'Jorge Eduardo Reita Reyes',
    title: 'Front End Developer',
    email: 'jorgereita.alc@gmail.com',
    id: '1024531685',
    phone: '(+57) 3213014909',
    linkedin: 'www.linkedin.com/in/jorgereita'
  };

  yearlyData: YearlyEmissionData[] = [];
  loading = false;

  constructor(private emissionDataService: EmissionDataService) {}

  ngOnInit(): void {
    this.loadChartData();
  }

  /**
   * Loads emission data for chart generation
   */
  private loadChartData(): void {
    this.loading = true;
    this.emissionDataService.getEmissions().subscribe({
      next: (emissions) => {
        this.yearlyData = this.emissionDataService.aggregateByYear(emissions);
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading emissions for report:', err);
        this.loading = false;
      }
    });
  }

  /**
   * Downloads the emissions chart as a PNG image report
   */
  downloadReport(): void {
    if (this.yearlyData.length === 0) {
      alert('No data available to generate report.');
      return;
    }

    // Create a canvas element to render the chart
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      alert('Failed to create chart canvas.');
      return;
    }

    // Set white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Create chart data
    const labels = this.yearlyData.map(data => data.year.toString());
    const totalEmissions = this.yearlyData.map(data => data.totalEmissions);

    // Get all unique emission types
    const emissionTypes = new Set<string>();
    this.yearlyData.forEach(data => {
      Object.keys(data.byType).forEach(type => emissionTypes.add(type));
    });

    // Create datasets for each emission type
    const datasets: any[] = Array.from(emissionTypes).map((type, index) => {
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

    // Create a temporary chart instance
    const chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets
      },
      options: {
        responsive: false,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Annual Greenhouse Gas Emissions Report',
            font: {
              size: 20,
              weight: 'bold'
            },
            padding: 20
          },
          legend: {
            display: true,
            position: 'top',
            labels: {
              boxWidth: 10,
              boxHeight: 10
            }
          }
        },
        scales: {
          x: {
            title: {
              display: true,
              text: 'Year',
              font: {
                size: 14
              }
            },
            ticks: {
              font: {
                size: 12
              }
            }
          },
          y: {
            title: {
              display: true,
              text: 'Emissions (Metric Tons)',
              font: {
                size: 14
              }
            },
            beginAtZero: true,
            ticks: {
              font: {
                size: 12
              }
            }
          }
        }
      }
    });

    // Wait for chart to render, then download
    setTimeout(() => {
      try {
        const imageData = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        const timestamp = new Date().toISOString().split('T')[0];
        link.download = `emissions-report-${timestamp}.png`;
        link.href = imageData;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Clean up
        chart.destroy();
      } catch (error) {
        console.error('Error downloading chart:', error);
        alert('Failed to download report. Please try again.');
        chart.destroy();
      }
    }, 1000);
  }


  openLinkedIn(): void {
    window.open(`https://www.linkedin.com/in/jorge-eduardo-reita-reyes-917534176/`, '_blank');
  }

  sendEmail(): void {
    window.location.href = `mailto:${this.profile.email}`;
  }
}

