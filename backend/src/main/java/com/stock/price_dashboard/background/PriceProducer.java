package com.stock.price_dashboard.background;

import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.scheduling.annotation.Scheduled;

import stock.Stock.StockPrice;

public class PriceProducer {

    private final RedisTemplate<String, StockPrice> redisTemplate;

    public PriceProducer(RedisTemplate<String, StockPrice> redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    @Scheduled(fixedRate = 5000)
    private void startPriceSimulator() {
        String[] symbols = { "AAPL", "GOOGL", "AMZN", "MSFT", "TSLA" };

        for (String symbol : symbols) {
            double basePrice = switch (symbol) {
                case "AAPL" -> 220.0;
                case "TSLA" -> 380.0;
                case "GOOGL" -> 165.0;
                case "MSFT" -> 300.0;
                case "AMZN" -> 3300.0;
                default -> 100.0 + Math.random() * 200;
            };

            double price = basePrice + (Math.random() * 10 - 5);
            double changePercent = (Math.random() * 6) - 3;

            StockPrice stockPrice = StockPrice.newBuilder()
                    .setSymbol(symbol)
                    .setPrice(price)
                    .setChangePercent(changePercent)
                    .setTimestamp(System.currentTimeMillis())
                    .setCurrency("USD")
                    .build();

            redisTemplate.opsForValue().set(symbol, stockPrice);
        }
    }
}
