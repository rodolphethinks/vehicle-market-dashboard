import { useRef, useEffect } from 'react'
import { Chart, registerables } from 'chart.js'
import ChartCard from './ChartCard'

Chart.register(...registerables)

export function LineChart({ data2024, data2025 }) {
  const chartRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy()

    const allMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const data2024Map = Object.fromEntries(data2024.map((d) => [d.month, d.sales]))
    const data2025Map = Object.fromEntries(data2025.map((d) => [d.month, d.sales]))

    const months2024 = data2024.map((d) => d.month)
    const months2025 = data2025.map((d) => d.month)
    const allUsedMonths = [...new Set([...months2024, ...months2025])]
    const labels = allMonths.filter((m) => allUsedMonths.includes(m))

    chartRef.current = new Chart(canvasRef.current, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: '2024',
            data: labels.map((m) => data2024Map[m] || null),
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 6,
            pointHoverRadius: 8,
          },
          {
            label: '2025',
            data: labels.map((m) => data2025Map[m] || null),
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 6,
            pointHoverRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'top' } },
        scales: {
          y: { beginAtZero: true, ticks: { callback: (v) => v / 1000 + 'K' } },
        },
      },
    })

    return () => {
      if (chartRef.current) chartRef.current.destroy()
    }
  }, [data2024, data2025])

  return (
    <ChartCard title="Monthly Sales Trend" chartRef={chartRef}>
      <div style={{ height: '300px' }}>
        <canvas ref={canvasRef}></canvas>
      </div>
    </ChartCard>
  )
}

export function BarChart({ data, labelKey, valueKey, title, colors }) {
  const chartRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy()

    chartRef.current = new Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels: data.map((d) => d[labelKey]),
        datasets: [
          {
            data: data.map((d) => d[valueKey]),
            backgroundColor: colors || data.map((_, i) => `hsl(${210 + i * 15}, 70%, ${50 + i * 3}%)`),
            borderRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { callback: (v) => v / 1000 + 'K' } },
        },
      },
    })

    return () => {
      if (chartRef.current) chartRef.current.destroy()
    }
  }, [data, labelKey, valueKey, colors])

  return (
    <ChartCard title={title} chartRef={chartRef}>
      <div style={{ height: '300px' }}>
        <canvas ref={canvasRef}></canvas>
      </div>
    </ChartCard>
  )
}

export function DoughnutChart({ data, labelKey, valueKey, title }) {
  const chartRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy()

    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16']

    chartRef.current = new Chart(canvasRef.current, {
      type: 'doughnut',
      data: {
        labels: data.map((d) => d[labelKey]),
        datasets: [
          {
            data: data.map((d) => d[valueKey]),
            backgroundColor: colors,
            borderWidth: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right', labels: { boxWidth: 12, padding: 15 } },
        },
      },
    })

    return () => {
      if (chartRef.current) chartRef.current.destroy()
    }
  }, [data, labelKey, valueKey])

  return (
    <ChartCard title={title} chartRef={chartRef}>
      <div style={{ height: '280px' }}>
        <canvas ref={canvasRef}></canvas>
      </div>
    </ChartCard>
  )
}

export function PolarChart({ data, labelKey, valueKey, title }) {
  const chartRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy()

    const colors = [
      '#3b82f6',
      '#10b981',
      '#f59e0b',
      '#ef4444',
      '#8b5cf6',
      '#ec4899',
      '#06b6d4',
      '#84cc16',
      '#f97316',
      '#14b8a6',
    ]

    chartRef.current = new Chart(canvasRef.current, {
      type: 'polarArea',
      data: {
        labels: data.slice(0, 8).map((d) => d[labelKey]),
        datasets: [
          {
            data: data.slice(0, 8).map((d) => d[valueKey]),
            backgroundColor: colors.map((c) => c + '99'),
            borderColor: colors,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right', labels: { boxWidth: 12, padding: 10 } },
        },
      },
    })

    return () => {
      if (chartRef.current) chartRef.current.destroy()
    }
  }, [data, labelKey, valueKey])

  return (
    <ChartCard title={title} chartRef={chartRef}>
      <div style={{ height: '280px' }}>
        <canvas ref={canvasRef}></canvas>
      </div>
    </ChartCard>
  )
}
