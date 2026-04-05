import PriceCard from "./PriceCard";
import MainChart from "./Chart";
import { useStocks } from "../hooks/useStocks";
import { useStockContext } from "../context/StockContext";
import { useState } from "react";

const StockDetails = () => {
  const stocks = useStocks();
  const { selectedContextStock, removeStock } = useStockContext();

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const stockData = stocks[selectedContextStock || "AAPL"];

  if (!selectedContextStock) {
    return (
      <div className="flex-1 bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400 text-xl">No stock selected</p>
          <p className="text-slate-500 mt-2">Select a stock from the sidebar</p>
        </div>
      </div>
    );
  }

  if (!stockData) {
    return (
      <div className="flex-1 bg-slate-950 flex items-center justify-center">
        <p className="text-slate-400">Loading stock data...</p>
      </div>
    );
  }

  const handleDeleteConfirm = () => {
    removeStock(selectedContextStock);
    setShowDeleteModal(false);
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-950 p-8 overflow-hidden relative">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <h1 className="text-3xl font-bold">{stockData.symbol} Stock</h1>
        <button
          onClick={() => setShowDeleteModal(true)}
          className="flex items-center gap-2 text-red-400 hover:text-red-500 transition-colors"
        >
          🗑 Delete
        </button>
      </div>

      {/* Price Cards */}
      <div className="flex gap-6 mb-8">
        <PriceCard title="Current Price" value={stockData.price.toFixed(2)} change={stockData.change.toFixed(2) + "%"} positive={stockData.change >= 0} />
        <PriceCard title="Prev Close" value="$219.78" change="0.5%" positive={true} />
      </div>

      {/* Chart */}
      <div className="flex-1 min-h-0 rounded-xl overflow-hidden border border-slate-800">
        <MainChart />
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-slate-800 rounded-2xl p-8 w-full max-w-md mx-4 border border-slate-700">
            <h3 className="text-xl font-semibold text-white mb-2">Delete {stockData.symbol}?</h3>
            <p className="text-slate-400 mb-8">
              Are you sure you want to remove <span className="font-medium text-white">{stockData.symbol}</span> from your stock list?
              <br />
              This action cannot be undone.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-3 rounded-xl bg-slate-700 hover:bg-slate-600 transition font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-700 transition font-medium"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StockDetails;