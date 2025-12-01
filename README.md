# Greenhouse Gas Emissions Dashboard

A modern Angular web application for visualizing and analyzing annual greenhouse gas emissions data. Built with Angular 17, Angular Material, and Chart.js.

## Features

- 📊 **Time-Series Visualization**: Interactive line charts showing emissions trends over time
- 🔍 **Advanced Filtering**: Filter data by country, activity, or emission type
- 📈 **Data Aggregation**: Automatic aggregation of emissions by year with breakdown by type
- 📱 **Responsive Design**: Mobile-friendly interface using Angular Material
- 🧪 **Unit Tests**: Comprehensive test coverage for services and components
- 🎨 **Modern UI**: Clean, professional interface with Material Design

## Technology Stack

- **Framework**: Angular 17 (Standalone Components)
- **UI Library**: Angular Material
- **Charts**: Chart.js with ng2-charts
- **Language**: TypeScript
- **Testing**: Jasmine & Karma
- **Styling**: SCSS

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── emissions-chart/          # Chart visualization component
│   │   └── emissions-dashboard/      # Main dashboard component
│   ├── models/
│   │   └── emission.interface.ts     # TypeScript interfaces
│   ├── services/
│   │   └── emission-data.service.ts  # Data service with filtering logic
│   ├── app.component.ts              # Root component
│   └── app.component.html
├── assets/
│   └── emissions-data.json           # Sample emission data
├── main.ts                           # Application bootstrap
└── styles.scss                       # Global styles
```

## Architecture

### Separation of Concerns

The application follows Angular best practices with clear separation:

- **Components**: Handle presentation and user interaction
  - `EmissionsDashboardComponent`: Main orchestrator, manages filters and data flow
  - `EmissionsChartComponent`: Pure visualization component

- **Services**: Handle business logic and data operations
  - `EmissionDataService`: Data loading, filtering, and aggregation

- **Models**: Type-safe data structures
  - `Emission`: Core data interface
  - `EmissionFilters`: Filter criteria interface
  - `YearlyEmissionData`: Aggregated data structure

### Key Features Implementation

1. **Data Loading**: HTTP service loads JSON from assets folder
2. **Filtering**: Multi-criteria filtering with real-time updates
3. **Aggregation**: Yearly aggregation with emission type breakdown
4. **Visualization**: Chart.js line chart with multiple datasets
5. **Statistics**: Real-time calculation of totals, averages, and ranges

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:4200`

### Building for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Running Tests

```bash
npm test
```

## Data Format

The application expects JSON data in the following format:

```json
[
  {
    "year": 2015,
    "emissions": 5.2,
    "emission_type": "CO2",
    "country": "United Kingdom",
    "activity": "Air travel"
  }
]
```

## Usage

1. **View All Data**: The dashboard loads and displays all emission records by default
2. **Apply Filters**: Use the dropdown menus to filter by:
   - Country
   - Activity
   - Emission Type
3. **Clear Filters**: Click "Clear Filters" to reset all filters
4. **View Statistics**: See total emissions, averages, and year ranges in the statistics chips
5. **Analyze Trends**: The chart shows emissions over time with breakdown by type

## Testing

The project includes unit tests for:

- **EmissionDataService**: Tests for data loading, filtering, and aggregation
- **EmissionsDashboardComponent**: Tests for component initialization, filtering, and error handling

Run tests with:
```bash
npm test
```

## Code Quality

- **TypeScript**: Strict type checking enabled
- **Interfaces**: All data structures are typed with TypeScript interfaces
- **Documentation**: JSDoc comments for all public methods
- **Modular Design**: Standalone components for better tree-shaking
- **Clean Code**: Separation of concerns, single responsibility principle

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for demonstration purposes.

## Author

Built as a technical assessment demonstrating:
- Advanced Angular and TypeScript knowledge
- Clean architecture and separation of concerns
- Data visualization capabilities
- Testing practices
- Modern UI/UX design

