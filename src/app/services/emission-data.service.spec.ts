import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EmissionDataService } from './emission-data.service';
import { Emission, EmissionFilters } from '../models/emission.interface';

describe('EmissionDataService', () => {
  let service: EmissionDataService;
  let httpMock: HttpTestingController;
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
    },
    {
      year: 2015,
      emissions: 12.5,
      emission_type: 'CO2',
      country: 'United States',
      activity: 'Energy'
    }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [EmissionDataService]
    });
    service = TestBed.inject(EmissionDataService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch emissions from JSON file', () => {
    service.getEmissions().subscribe(emissions => {
      expect(emissions).toEqual(mockEmissions);
      expect(emissions.length).toBe(3);
    });

    const req = httpMock.expectOne('assets/emissions-data.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockEmissions);
  });

  it('should filter emissions by country', () => {
    const filters: EmissionFilters = { country: 'United Kingdom' };
    const filtered = service.filterEmissions(mockEmissions, filters);
    
    expect(filtered.length).toBe(2);
    expect(filtered.every(e => e.country === 'United Kingdom')).toBe(true);
  });

  it('should filter emissions by activity', () => {
    const filters: EmissionFilters = { activity: 'Waste' };
    const filtered = service.filterEmissions(mockEmissions, filters);
    
    expect(filtered.length).toBe(1);
    expect(filtered[0].activity).toBe('Waste');
  });

  it('should filter emissions by emission type', () => {
    const filters: EmissionFilters = { emission_type: 'CO2' };
    const filtered = service.filterEmissions(mockEmissions, filters);
    
    expect(filtered.length).toBe(2);
    expect(filtered.every(e => e.emission_type === 'CO2')).toBe(true);
  });

  it('should filter emissions by multiple criteria', () => {
    const filters: EmissionFilters = {
      country: 'United Kingdom',
      emission_type: 'CO2'
    };
    const filtered = service.filterEmissions(mockEmissions, filters);
    
    expect(filtered.length).toBe(1);
    expect(filtered[0].country).toBe('United Kingdom');
    expect(filtered[0].emission_type).toBe('CO2');
  });

  it('should return all emissions when no filters are applied', () => {
    const filters: EmissionFilters = {};
    const filtered = service.filterEmissions(mockEmissions, filters);
    
    expect(filtered.length).toBe(mockEmissions.length);
  });

  it('should aggregate emissions by year', () => {
    const aggregated = service.aggregateByYear(mockEmissions);
    
    expect(aggregated.length).toBe(2); // 2015 and 2016
    expect(aggregated.find(a => a.year === 2015)?.totalEmissions).toBe(17.7); // 5.2 + 12.5
    expect(aggregated.find(a => a.year === 2016)?.totalEmissions).toBe(2.9);
  });

  it('should get unique filter options', () => {
    const options = service.getFilterOptions(mockEmissions);
    
    expect(options.countries).toContain('United Kingdom');
    expect(options.countries).toContain('United States');
    expect(options.activities).toContain('Air travel');
    expect(options.activities).toContain('Waste');
    expect(options.activities).toContain('Energy');
    expect(options.emissionTypes).toContain('CO2');
    expect(options.emissionTypes).toContain('N2O');
  });

  it('should sort filter options alphabetically', () => {
    const options = service.getFilterOptions(mockEmissions);
    
    expect(options.countries).toEqual(['United Kingdom', 'United States']);
    expect(options.activities).toEqual(['Air travel', 'Energy', 'Waste']);
  });
});

