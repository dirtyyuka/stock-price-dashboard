const Websocket = require("ws");
const client = require("./grpcClient");

const wss = new Websocket.Server({ port: 8081 });

wss.on("connection", (ws) => {
    const call = client.subscribeToPrices({
        symbol: ["AAPL", "TSLA", "GOOGL", "MSFT", "AMZN"] // Subscribe to multiple stocks,
    });

    call.on("data", (stockPrice) => {
        ws.send(JSON.stringify(stockPrice));
    });

    call.on("close", () => {
        console.log("gRPC stream closed");
        call.cancel();
    });

    ws.onerror = (err) => {
        console.error("WebSocket error:", err);
    };
});

console.log("WebSocket server is running on ws://localhost:8081");