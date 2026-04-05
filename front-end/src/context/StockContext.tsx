import { createContext, useContext, useState } from "react";

type StockContextType = {
    selectedContextStock: string;
    setSelectedContextStock: (symbol: string) => void;

    selectedStocks: string[];
    addStock: (symbol: string) => void;
    removeStock: (symbol: string) => void;
}

const StockContext = createContext<StockContextType | null>(null);

export const StockProvider = ({ children }: { children: React.ReactNode }) => {
    const [selectedContextStock, setSelectedContextStock] = useState("AAPL");
    const [selectedStocks, setSelectedStocks] = useState<string[]>(["AAPL", "TSLA"]);

    const addStock = (symbol: string) => {
        setSelectedStocks(prev => [...prev, symbol]);
    }

    const removeStock = (symbol: string) => {
        setSelectedStocks(prev => prev.filter(s => s !== symbol));
        if (selectedContextStock === symbol) {
            setSelectedContextStock(""); // Clear selected stock if it's removed
        }
    }

    return (
        <StockContext.Provider value={{
            selectedContextStock, setSelectedContextStock,
            selectedStocks, addStock, removeStock
        }}>
            {children}
        </StockContext.Provider>
    );
};

export const useStockContext = () => {
    const context = useContext(StockContext);
    if (!context) {
        throw new Error("useStockContext must be used within a StockProvider");
    }
    return context;
};