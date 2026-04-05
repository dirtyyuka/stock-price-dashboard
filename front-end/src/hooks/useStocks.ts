import { useEffect, useState } from "react";

type Stock = {
    symbol: string;
    price: number;
    change: number;
    positive: boolean;
};

export const useStocks = () => {
    const [stocks, setStocks] = useState<Record<string, Stock>>({});

    useEffect(() => {
        const ws = new WebSocket("ws://localhost:8081");

        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);

            setStocks((prev) => {
                const updated = { ...prev };

                data.prices.forEach((p: any) => {
                    updated[p.symbol] = {
                        symbol: p.symbol,
                        price: Number(p.price),
                        change: Number(p.change_percent),
                        positive: p.change_percent >= 0,
                    };
                });

                return updated;
            });
        };

        ws.onclose = () => {
            console.log("WebSocket connection closed");
        };

        return () => ws.close();
    }, []);

    return stocks;
}

