# DashboardSection

Reusable dashboard section that fetches JSON data from an API and displays a data table and a chart side-by-side using MUI and Recharts.

## Usage

```jsx
import DashboardSection from 'src/components/DashboardSection/DashboardSection';

<DashboardSection apiUrl="https://api.example.com/users" sectionTitle="Users" />
```

## Props
- `apiUrl: string` - endpoint returning JSON array or { data: [...] }
- `tableColumns?: Array` - columns for the DataGrid
- `tablePageSize?: number` - default page size
- `chartSeries?: Array` - series config for the chart (array of { dataKey, name?, color? })
- `chartXKey?: string` - xKey for chart points (default: 'date')
- `sectionTitle?: string` - title displayed above the content

## Behavior
- Shows a loading spinner while fetching
- Shows a warning Alert and uses mock fallback data when fetch fails
- Responsive layout: stacked on small screens, two columns on md+

## Example with custom props

```jsx
<DashboardSection 
  apiUrl="https://api.example.com/sales"
  sectionTitle="Sales Dashboard"
  tableColumns={[
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'product', headerName: 'Product', flex: 1 },
    { field: 'revenue', headerName: 'Revenue', type: 'number', width: 120 },
  ]}
  chartSeries={[
    { dataKey: 'revenue', name: 'Revenue', color: '#4caf50' }
  ]}
  chartXKey="date"
/>
```
