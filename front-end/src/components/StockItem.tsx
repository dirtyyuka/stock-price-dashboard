import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale } from "chart.js";
import { useStockContext } from "../context/StockContext";

ChartJS.register(LineElement, CategoryScale, LinearScale);

type Props = {
  symbol: string;
  name?: string;
  price: string;
  change: string;
  isPositive: boolean;
};

const StockItem = ({ symbol, name, price, change, isPositive }: Props) => {
  // Mini sparkline data
  const sparkData = {
    labels: Array.from({ length: 12 }),
    datasets: [{
      data: Array.from({ length: 12 }, () => Math.random() * 30 + 10),
      borderColor: isPositive ? "#22c55e" : "#f87171",
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 0,
    }],
  };

  const sparkOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: { x: { display: false }, y: { display: false } },
    plugins: { legend: { display: false } },
  };

  const { setSelectedContextStock } = useStockContext();

  return (
    <div className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-700 transition cursor-pointer group"
      onClick={() => setSelectedContextStock(symbol)}>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-lg">
          {symbol === "AAPL" && ""}
          {symbol === "TSLA" && "⚡"}
          {symbol === "GOOGL" && "G"}
          {symbol === "MSFT" && "▦"}
          {symbol === "ORCL" && "○"}
        </div>
        <div>
          <div className="font-semibold">{symbol}</div>
          {name && <div className="text-xs text-slate-500">{name}</div>}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-16 h-10">
          <Line data={sparkData} options={sparkOptions} />
        </div>

        <div className="text-right min-w-[70px]">
          <div className="font-medium">${price}</div>
          <div className={`text-sm ${isPositive ? "text-green-400" : "text-red-400"}`}>
            {isPositive ? "+" : ""}{change}%
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockItem;