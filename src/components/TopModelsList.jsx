export default function TopModelsList({ data }) {
  const formatNumber = (num) => num.toLocaleString()
  const maxSales = Math.max(...data.map((d) => d.sales))

  return (
    <div className="chart-container card-gradient rounded-2xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">🏆 Top 15 Best-Selling Models</h3>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {data.map((item, index) => (
          <div key={index} className="relative">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    index < 3 ? 'bg-yellow-400 text-yellow-900' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {index + 1}
                </span>
                <span className="font-medium text-gray-800 text-sm">{item.model}</span>
                <span className="text-xs text-gray-500">({item.brand})</span>
              </div>
              <span className="font-semibold text-gray-700 text-sm">{formatNumber(item.sales)}</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(item.sales / maxSales) * 100}%`,
                  background: index < 3 ? 'linear-gradient(90deg, #f59e0b, #fbbf24)' : 'linear-gradient(90deg, #3b82f6, #60a5fa)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
