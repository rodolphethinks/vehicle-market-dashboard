import { useMemo } from 'react'
import StatCard from './StatCard'
import { LineChart, BarChart, DoughnutChart, PolarChart } from './Charts'
import TopModelsList from './TopModelsList'
import ExportPanel from './ExportPanel'
import {
  calculateSummary,
  calculateMonthlyTrend,
  calculateTopBrands,
  calculateNationality,
  calculateFuelTypes,
  calculateBodyTypes,
  calculateTopModels,
  calculateVehicleClass,
} from '../utils/calculations'
import { generateNotebookLMExport, downloadMarkdown } from '../utils/exportUtils'

export default function Dashboard({ data, onReset }) {
  const { records, monthlyColumns } = data

  // Calculate all data
  const calculations = useMemo(() => {
    const summary = calculateSummary(records, monthlyColumns)
    const monthlyTrend = calculateMonthlyTrend(records, monthlyColumns)
    const topBrands = calculateTopBrands(records)
    const nationality = calculateNationality(records)
    const fuelTypes = calculateFuelTypes(records)
    const bodyTypes = calculateBodyTypes(records)
    const topModels = calculateTopModels(records)
    const vehicleClass = calculateVehicleClass(records)

    return { summary, monthlyTrend, topBrands, nationality, fuelTypes, bodyTypes, topModels, vehicleClass }
  }, [records, monthlyColumns])

  const { summary, monthlyTrend, topBrands, nationality, fuelTypes, bodyTypes, topModels, vehicleClass } = calculations
  const marketShare = ((summary.seater7Sales / summary.totalSales) * 100).toFixed(1)

  const handleExport = () => {
    const content = generateNotebookLMExport(
      records,
      monthlyColumns,
      summary,
      monthlyTrend,
      topBrands,
      nationality,
      fuelTypes,
      topModels
    )
    downloadMarkdown(content)
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">🚗 Vehicle Market Dashboard</h1>
          <p className="text-blue-100">Korean 7-Seater Market Analysis • {monthlyColumns.length} Months of Data</p>
        </div>

        {/* Export Panel */}
        <ExportPanel onExport={handleExport} onNewFile={onReset} />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Sales"
            value={summary.totalSales}
            subtitle="All vehicle sales"
            delay={1}
            color="bg-blue-500"
            icon="chart"
          />
          <StatCard
            title="7+ Seater Sales"
            value={summary.seater7Sales}
            subtitle={`${marketShare}% of market`}
            delay={2}
            color="bg-emerald-500"
            icon="users"
          />
          <StatCard
            title="Unique Brands"
            value={summary.uniqueBrands}
            subtitle="Active manufacturers"
            delay={3}
            color="bg-purple-500"
            icon="building"
          />
          <StatCard
            title="Model Variants"
            value={summary.uniqueModels}
            subtitle="Different configurations"
            delay={4}
            color="bg-amber-500"
            icon="grid"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <LineChart data2024={monthlyTrend.data2024} data2025={monthlyTrend.data2025} />
          <BarChart data={topBrands} labelKey="brand" valueKey="sales" title="Top 10 Brands by Sales" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <DoughnutChart data={nationality} labelKey="nationality" valueKey="sales" title="Sales by Brand Nationality" />
          <DoughnutChart
            data={fuelTypes.slice(0, 6)}
            labelKey="fuel_type"
            valueKey="sales"
            title="Fuel Type Distribution"
          />
          <PolarChart data={bodyTypes} labelKey="body_type" valueKey="sales" title="Body Type Distribution" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <TopModelsList data={topModels} />
          <PolarChart data={vehicleClass} labelKey="vehicle_class" valueKey="sales" title="Vehicle Class Distribution" />
        </div>

        {/* Footer */}
        <div className="text-center text-blue-200 text-sm py-4">
          <p>Built by Rodolphe Bouvier - AI Team</p>
        </div>
      </div>
    </div>
  )
}
