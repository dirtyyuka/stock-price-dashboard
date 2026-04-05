import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useEffect, useState } from "react";
import { useStocks } from "../hooks/useStocks";
import { useStockContext } from "../context/StockContext";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip
);

const timeRanges = ["1m", "5m", "15m", "1H", "1D", "5D", "1M", "6M", "1Y"];

const MainChart = () => {
  const stocks = useStocks(); // Use the same hook the Sidebar uses!
  const { selectedContextStock } = useStockContext();
  const stockData = stocks[selectedContextStock || "AAPL"]; // Default to AAPL if none selected

  const MAX_POINTS = 300; // Max points to keep for the chart
  const [allPrices, setAllPrices] = useState<number[]>([]);
  const [selectedRange, setSelectedRange] = useState("1D");

  const rangeMap: Record<string, number> = {
    "1m": 20,
    "5m": 40,
    "15m": 60,
    "1H": 100,
    "1D": 150,
    "5D": 200,
    "1M": 250,
    "6M": 280,
    "1Y": 300,
  };

  useEffect(() => {
    if (stockData?.price) {
      setAllPrices((prev) => [...prev.slice(-MAX_POINTS), stockData.price]);
    }
  }, [stockData?.price]);

  const priceHistory = allPrices.slice(-rangeMap[selectedRange]);
  const isPositive = (stockData?.change ?? 0) >= 0;
  const currentColor = isPositive ? "#22c55e" : "#ef4444";

  const data = {
    labels: priceHistory.map((_, i) => i),
    datasets: [
      {
        label: `${selectedContextStock} Price`,
        data: priceHistory,
        borderColor: currentColor,
        borderWidth: 2,
        tension: 0.25,
        pointRadius: 0,
        fill: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: false as const,
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: "index" as const,
        intersect: false,
        backgroundColor: "#020617",
        borderColor: "#334155",
        borderWidth: 1,
        titleColor: "#e2e8f0",
        bodyColor: "#e2e8f0",
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(148, 163, 184, 0.1)" },
        ticks: { display: false },
      },
      y: {
        grid: { color: "rgba(148, 163, 184, 0.1)" },
        ticks: { color: "#94a3b8" },
        suggestedMin: Math.min(...priceHistory) - 5,
        suggestedMax: Math.max(...priceHistory) + 5,
      },
    },
  };

  if (priceHistory.length === 0) {
    return <div className="text-slate-400">Loading chart...</div>;
  }

  if (!stockData) {
    return (
      <div className="flex-1 p-8 bg-slate-950 text-slate-400">
        Connecting to live feed...
      </div>
    );
  };

  return (
    <div className="bg-slate-900 p-4 rounded-2xl border border-slate-700 w-full h-full flex flex-col">
      {/* Time Range Filter */}
      <div className="flex justify-between items-center mb-4 px-2">
        <div className="flex gap-1 bg-slate-800 rounded-lg p-1">
          {timeRanges.map((range) => (
            <button
              key={range}
              onClick={() => setSelectedRange(range)}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${selectedRange === range
                  ? "bg-green-500 text-black shadow"
                  : "text-slate-400 hover:text-white hover:bg-slate-700"
                }`}
            >
              {range}
            </button>
          ))}
        </div>

        <div className="text-xs text-slate-500">AAPL • Last Updated Now</div>
      </div>

      {/* Chart */}
      <div className="flex-1">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default MainChart;