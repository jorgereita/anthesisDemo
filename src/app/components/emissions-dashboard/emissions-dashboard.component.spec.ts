import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { EmissionsDashboardComponent } from './emissions-dashboard.component';
import { EmissionDataService } from '../../services/emission-data.service';
import { Emission } from '../../models/emission.interface';
import { of, throwError } from 'rxjs';

describe('EmissionsDashboardComponent', () => {
  let component: EmissionsDashboardComponent;
  let fixture: ComponentFixture<EmissionsDashboardComponent>;
  let service: EmissionDataService;
  const mockEmissions: Emission[] = [
    {
      year: 2015,
      emissions: 5.2,
      emission_type: 'CO2',
      country: 'United Kingdom',
      activity: 'Air travel'
    },
    {
      year: 2016,
      emissions: 2.9,
      emission_type: 'N2O',
      country: 'United Kingdom',
      activity: 'Waste'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        EmissionsDashboardComponent,
        HttpClientTestingModule,
        NoopAnimationsModule
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EmissionsDashboardComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(EmissionDataService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load emissions on init', () => {
    spyOn(service, 'getEmissions').and.returnValue(of(mockEmissions));
    spyOn(service, 'getFilterOptions').and.returnValue({
      countries: ['United Kingdom'],
      activities: ['Air travel', 'Waste'],
      emissionTypes: ['CO2', 'N2O']
    });
    spyOn(service, 'aggregateByYear').and.returnValue([]);

    component.ngOnInit();

    expect(service.getEmissions).toHaveBeenCalled();
    expect(component.allEmissions).toEqual(mockEmissions);
    expect(component.filteredEmissions).toEqual(mockEmissions);
  });

  it('should handle error when loading emissions', () => {
    spyOn(service, 'getEmissions').and.returnValue(throwError(() => new Error('Network error')));
    
    component.ngOnInit();

    expect(component.error).toBeTruthy();
    expect(component.loading).toBe(false);
  });

  it('should apply filters correctly', () => {
    component.allEmissions = mockEmissions;
    component.selectedCountry = 'United Kingdom';
    component.selectedActivity = 'Air travel';
    
    spyOn(service, 'filterEmissions').and.returnValue([mockEmissions[0]]);
    spyOn(service, 'aggregateByYear').and.returnValue([]);
    spyOn(component as any, 'calculateStatistics');

    component.applyFilters();

    expect(service.filterEmissions).toHaveBeenCalledWith(mockEmissions, {
      country: 'United Kingdom',
      activity: 'Air travel'
    });
    expect(component.filteredEmissions.length).toBe(1);
  });

  it('should clear filters and reset data', () => {
    component.allEmissions = mockEmissions;
    component.filteredEmissions = [mockEmissions[0]];
    component.selectedCountry = 'United Kingdom';
    component.selectedActivity = 'Air travel';
    
    spyOn(service, 'aggregateByYear').and.returnValue([]);
    spyOn(component as any, 'calculateStatistics');

    component.clearFilters();

    expect(component.selectedCountry).toBe('');
    expect(component.selectedActivity).toBe('');
    expect(component.filteredEmissions).toEqual(mockEmissions);
  });

  it('should detect active filters', () => {
    component.selectedCountry = '';
    component.selectedActivity = '';
    component.selectedEmissionType = '';
    expect(component.hasActiveFilters()).toBe(false);

    component.selectedCountry = 'United Kingdom';
    expect(component.hasActiveFilters()).toBe(true);
  });

  it('should calculate statistics correctly', () => {
    component.filteredEmissions = mockEmissions;
    
    (component as any).calculateStatistics();

    expect(component.totalEmissions).toBe(8.1); // 5.2 + 2.9
    expect(component.averageEmissions).toBe(4.05); // 8.1 / 2
    expect(component.yearRange).toBe('2015 - 2016');
  });
});

