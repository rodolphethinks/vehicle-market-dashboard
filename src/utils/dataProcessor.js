import Papa from 'papaparse'

export function processCSVData(csvText) {
  // Parse CSV
  const result = Papa.parse(csvText, { header: false, skipEmptyLines: true })
  const rows = result.data

  if (rows.length < 3) {
    throw new Error('CSV must have at least 3 rows (2 header rows + data)')
  }

  const headerRow1 = rows[0]
  const headerRow2 = rows[1]
  const dataRows = rows.slice(2)

  // Build column mapping
  const columns = []
  const monthlyColIndices = []
  let currentYear = null

  for (let i = 0; i < headerRow1.length; i++) {
    const h1 = (headerRow1[i] || '').toString().trim()
    const h2 = (headerRow2[i] || '').toString().trim()

    if (h1.includes('2024년')) currentYear = '2024'
    else if (h1.includes('2025년')) currentYear = '2025'

    if (h2.includes('월') && currentYear) {
      const monthNum = h2.replace('월', '').trim()
      columns.push({ name: `${currentYear}_${monthNum}월`, index: i, isMonthly: true })
      monthlyColIndices.push(i)
    } else {
      columns.push({ name: h1 || `col_${i}`, index: i, isMonthly: false })
    }
  }

  // Find column indices by Korean names
  const findColIndex = (koreanName) => {
    for (let i = 0; i < columns.length; i++) {
      if (columns[i].name === koreanName) return i
    }
    return -1
  }

  const brandIdx = findColIndex('브랜드')
  const nationalityIdx = findColIndex('브랜드 국적')
  const modelIdx = findColIndex('대표모델')
  const fuelIdx = findColIndex('연료1')
  const bodyIdx = findColIndex('외형')
  const classIdx = findColIndex('차급')
  const seatingIdx = findColIndex('승차정원')

  // Process data rows
  const records = dataRows.map((row) => {
    const monthlyValues = {}
    let rowTotal = 0

    monthlyColIndices.forEach((colIdx) => {
      const colName = columns[colIdx].name
      let val = (row[colIdx] || '0')
        .toString()
        .replace(/,/g, '')
        .replace(/ - /g, '0')
        .replace(/-/g, '0')
        .trim()
      val = parseInt(val) || 0
      monthlyValues[colName] = val
      rowTotal += val
    })

    return {
      brand: row[brandIdx] || '',
      brand_nationality: row[nationalityIdx] || '',
      representative_model: row[modelIdx] || '',
      fuel_type: row[fuelIdx] || '',
      body_type: row[bodyIdx] || '',
      vehicle_class: row[classIdx] || '',
      seating_capacity: parseInt(row[seatingIdx]) || 0,
      monthly: monthlyValues,
      total: rowTotal,
    }
  })

  const monthlyColumns = columns.filter((c) => c.isMonthly).map((c) => c.name)

  return { records, monthlyColumns }
}
