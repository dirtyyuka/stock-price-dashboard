import { useStocks } from "../hooks/useStocks";
import StockItem from "./StockItem";
import { useState, useMemo } from "react";
import { useStockContext } from "../context/StockContext";

const Sidebar = () => {
  const allStocks = useStocks();
  const { selectedStocks, addStock } = useStockContext();
  const [stockToAdd, setStockToAdd] = useState("");

  const handleAddStock = () => {
    const symbol = stockToAdd.trim().toUpperCase();
    if (symbol && !selectedStocks.includes(symbol)) {
      addStock(symbol);
      setStockToAdd("");
    }
  };

  // Filter selected stocks
  const displayedStocks = useMemo(() => {
    return selectedStocks
      .map(symbol => allStocks[symbol])
      .filter(Boolean);
  }, [selectedStocks, allStocks]);

  // === Portfolio Summary Calculation ===
  const portfolioSummary = useMemo(() => {
    if (displayedStocks.length === 0) {
      return { totalValue: 0, totalChange: 0, totalChangePercent: 0 };
    }

    const totalValue = displayedStocks.reduce((sum, stock) => sum + stock.price, 0);

    const totalChangeDollar = displayedStocks.reduce((sum, stock) => {
      return sum + (stock.price * stock.change) / 100;
    }, 0);

    const totalChangePercent = totalValue > 0
      ? (totalChangeDollar / (totalValue - totalChangeDollar)) * 100
      : 0;

    return {
      totalValue,
      totalChange: totalChangeDollar,
      totalChangePercent,
    };
  }, [displayedStocks]);

  const isPositive = portfolioSummary.totalChange >= 0;

  return (
    <div className="w-80 bg-slate-900 border-r border-slate-700 p-4 overflow-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">My Stocks</h2>
        <span className="text-xs text-slate-400">{selectedStocks.length} selected</span>
      </div>

      {/* Portfolio Summary */}
      {displayedStocks.length > 0 && (
        <div className="bg-slate-800 rounded-xl p-4 mb-6 border border-slate-700">
          <p className="text-xs text-slate-400 mb-2">Portfolio Summary</p>

          <div className="flex justify-between items-end mb-3">
            <span className="text-2xl font-semibold">
              ${portfolioSummary.totalValue.toFixed(2)}
            </span>
            <span className={`text-sm font-medium flex items-center gap-1 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
              {isPositive ? '↑' : '↓'}
              ${Math.abs(portfolioSummary.totalChange).toFixed(2)}
              <span className="text-xs">
                ({isPositive ? '+' : ''}{portfolioSummary.totalChangePercent.toFixed(2)}%)
              </span>
            </span>
          </div>

          <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full ${isPositive ? 'bg-green-500' : 'bg-red-500'}`}
              style={{ width: '100%' }}
            />
          </div>
        </div>
      )}

      {/* Add Stock Section */}
      <div className="flex gap-2 mb-6">
        <select
          className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 flex-1 text-sm"
          onChange={(e) => setStockToAdd(e.target.value)}
          value={stockToAdd}
        >
          <option value="">Add a stock...</option>
          <option value="AAPL">AAPL</option>
          <option value="TSLA">TSLA</option>
          <option value="GOOGL">GOOGL</option>
          <option value="MSFT">MSFT</option>
          <option value="AMZN">AMZN</option>
        </select>
        <button
          className="bg-green-500 hover:bg-green-600 px-6 rounded-lg text-sm font-medium transition"
          onClick={handleAddStock}
          disabled={!stockToAdd}
        >
          Add
        </button>
      </div>

      {/* Stock List */}
      <div className="space-y-1">
        {displayedStocks.length > 0 ? (
          displayedStocks.map((stock) => (
            <StockItem
              key={stock.symbol}
              symbol={stock.symbol}
              price={stock.price.toFixed(2)}
              change={stock.change.toFixed(2)}
              isPositive={stock.positive}
            />
          ))
        ) : (
          <p className="text-slate-400 text-sm py-8 text-center">
            No stocks selected yet
          </p>
        )}
      </div>
    </div>
  );
};

export default Sidebar;