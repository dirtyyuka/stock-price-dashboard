const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");

const packageDefinition = protoLoader.loadSync(
    path.join(__dirname, "stock.proto"),
    {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true,
    }
);

const stockProto = grpc.loadPackageDefinition(packageDefinition).stock;

// create client
const client = new stockProto.StockService(
    "localhost:9090",
    grpc.credentials.createInsecure()
);

module.exports = client;