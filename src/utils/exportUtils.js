export function generateNotebookLMExport(records, monthlyColumns, summary, monthlyTrend, topBrands, nationality, fuelTypes, topModels) {
  const formatNumber = (n) => n.toLocaleString()

  return `# Korean 7-Seater Vehicle Market Analysis Report

## Executive Summary
This report analyzes the Korean vehicle market focusing on 7-seater vehicles.
- **Data Period**: ${monthlyColumns.length} months of sales data
- **Total Market Sales**: ${formatNumber(summary.totalSales)} units
- **7+ Seater Sales**: ${formatNumber(summary.seater7Sales)} units (${((summary.seater7Sales / summary.totalSales) * 100).toFixed(1)}% of market)
- **Active Brands**: ${summary.uniqueBrands}
- **Model Variants**: ${summary.uniqueModels}

## Market Overview
The Korean vehicle market shows diverse activity across ${summary.uniqueBrands} brands offering ${summary.uniqueModels} different model configurations. The 7-seater segment represents a significant ${((summary.seater7Sales / summary.totalSales) * 100).toFixed(1)}% of total vehicle sales.

## Monthly Sales Trends

### 2024 Monthly Performance
${monthlyTrend.data2024.map((d) => `- **${d.month}**: ${formatNumber(d.sales)} units`).join('\n')}

### 2025 Monthly Performance  
${monthlyTrend.data2025.map((d) => `- **${d.month}**: ${formatNumber(d.sales)} units`).join('\n')}

## Top 10 Brands by Sales Volume
${topBrands.map((b, i) => `${i + 1}. **${b.brand}**: ${formatNumber(b.sales)} units`).join('\n')}

## Market Share by Brand Nationality
${nationality.map((n) => `- **${n.nationality}**: ${formatNumber(n.sales)} units (${((n.sales / summary.totalSales) * 100).toFixed(1)}%)`).join('\n')}

## Fuel Type Distribution
${fuelTypes.map((f) => `- **${f.fuel_type}**: ${formatNumber(f.sales)} units (${((f.sales / summary.totalSales) * 100).toFixed(1)}%)`).join('\n')}

## Top 15 Best-Selling Models
${topModels.map((m, i) => `${i + 1}. **${m.model}** (${m.brand}): ${formatNumber(m.sales)} units`).join('\n')}

## Key Insights

### Brand Dominance
${topBrands[0]?.brand || 'N/A'} leads the market with ${formatNumber(topBrands[0]?.sales || 0)} units sold, followed by ${topBrands[1]?.brand || 'N/A'} and ${topBrands[2]?.brand || 'N/A'}.

### Domestic vs Import
${
  nationality.find((n) => n.nationality === '국산')
    ? `Domestic brands (국산) account for ${formatNumber(nationality.find((n) => n.nationality === '국산')?.sales || 0)} units, representing ${(((nationality.find((n) => n.nationality === '국산')?.sales || 0) / summary.totalSales) * 100).toFixed(1)}% of the market.`
    : 'Market split between various nationalities.'
}

### Electrification Trend
- Electric vehicles: ${formatNumber(summary.evSales)} units (${((summary.evSales / summary.totalSales) * 100).toFixed(1)}%)
- Hybrid vehicles: ${formatNumber(summary.hybridSales)} units (${((summary.hybridSales / summary.totalSales) * 100).toFixed(1)}%)

---
*Report generated on ${new Date().toLocaleDateString()} from uploaded sales data*
*Built by Rodolphe Bouvier - AI Team*
`
}

export function downloadMarkdown(content, filename = 'vehicle-market-report.md') {
  const blob = new Blob([content], { type: 'text/markdown' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
