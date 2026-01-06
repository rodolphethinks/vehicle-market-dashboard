export function calculateSummary(records, monthlyColumns) {
  const totalSales = records.reduce((sum, r) => sum + r.total, 0)
  const seater7Sales = records
    .filter((r) => r.seating_capacity >= 7)
    .reduce((sum, r) => sum + r.total, 0)
  const uniqueBrands = new Set(records.map((r) => r.brand)).size
  const uniqueModels = new Set(records.map((r) => r.representative_model)).size

  const evSales = records
    .filter((r) => ['전기', 'Electric'].includes(r.fuel_type))
    .reduce((sum, r) => sum + r.total, 0)
  const hybridSales = records
    .filter((r) => ['하이브리드', 'HEV', 'PHEV'].includes(r.fuel_type))
    .reduce((sum, r) => sum + r.total, 0)

  return {
    totalSales,
    seater7Sales,
    uniqueBrands,
    uniqueModels,
    evSales,
    hybridSales,
    monthsIncluded: monthlyColumns.length,
  }
}

export function calculateMonthlyTrend(records, monthlyColumns) {
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const data2024 = []
  const data2025 = []

  monthlyColumns.forEach((col) => {
    const total = records.reduce((sum, r) => sum + (r.monthly[col] || 0), 0)
    const parts = col.split('_')
    const year = parts[0]
    const monthStr = parts[1].replace('월', '')
    const monthIdx = parseInt(monthStr) - 1
    const monthName = monthNames[monthIdx] || monthStr

    if (year === '2024') data2024.push({ month: monthName, sales: total })
    else if (year === '2025') data2025.push({ month: monthName, sales: total })
  })

  return { data2024, data2025 }
}

export function calculateTopBrands(records) {
  const brandTotals = {}
  records.forEach((r) => {
    brandTotals[r.brand] = (brandTotals[r.brand] || 0) + r.total
  })
  return Object.entries(brandTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([brand, sales]) => ({ brand, sales }))
}

export function calculateNationality(records) {
  const natTotals = {}
  records.forEach((r) => {
    const nat = r.brand_nationality || 'Unknown'
    natTotals[nat] = (natTotals[nat] || 0) + r.total
  })
  return Object.entries(natTotals)
    .sort((a, b) => b[1] - a[1])
    .map(([nationality, sales]) => ({ nationality, sales }))
}

export function calculateFuelTypes(records) {
  const fuelTotals = {}
  records.forEach((r) => {
    const fuel = r.fuel_type || 'Unknown'
    fuelTotals[fuel] = (fuelTotals[fuel] || 0) + r.total
  })
  return Object.entries(fuelTotals)
    .sort((a, b) => b[1] - a[1])
    .map(([fuel_type, sales]) => ({ fuel_type, sales }))
}

export function calculateBodyTypes(records) {
  const bodyTotals = {}
  records.forEach((r) => {
    const body = r.body_type || 'Unknown'
    bodyTotals[body] = (bodyTotals[body] || 0) + r.total
  })
  return Object.entries(bodyTotals)
    .sort((a, b) => b[1] - a[1])
    .map(([body_type, sales]) => ({ body_type, sales }))
}

export function calculateTopModels(records) {
  const modelTotals = {}
  const modelBrands = {}
  records.forEach((r) => {
    const model = r.representative_model
    modelTotals[model] = (modelTotals[model] || 0) + r.total
    modelBrands[model] = r.brand
  })
  return Object.entries(modelTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([model, sales]) => ({ model, brand: modelBrands[model], sales }))
}

export function calculateVehicleClass(records) {
  const classTotals = {}
  records.forEach((r) => {
    const cls = r.vehicle_class || 'Unknown'
    classTotals[cls] = (classTotals[cls] || 0) + r.total
  })
  return Object.entries(classTotals)
    .sort((a, b) => b[1] - a[1])
    .map(([vehicle_class, sales]) => ({ vehicle_class, sales }))
}
