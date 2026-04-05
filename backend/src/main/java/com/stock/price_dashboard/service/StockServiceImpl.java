package com.stock.price_dashboard.service;

import java.util.List;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.TimeUnit;

import org.springframework.data.redis.core.RedisTemplate;

import io.grpc.stub.ServerCallStreamObserver;
import io.grpc.stub.StreamObserver;
import net.devh.boot.grpc.server.service.GrpcService;
import stock.Stock.StockPrice;
import stock.Stock.StockPriceUpdate;
import stock.Stock.SubscribeRequest;
import stock.StockServiceGrpc;

@GrpcService
public class StockServiceImpl extends StockServiceGrpc.StockServiceImplBase {

    private final RedisTemplate<String, StockPrice> redisTemplate;

    private final ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(1);

    public StockServiceImpl(RedisTemplate<String, StockPrice> redisTemplate) {
        // Initialize stock prices and start price updates
        this.redisTemplate = redisTemplate;
    }

    @Override
    public void subscribeToPrices(SubscribeRequest request, StreamObserver<StockPriceUpdate> responseObserver) {
    
        ScheduledFuture<?> future = scheduler.scheduleAtFixedRate(() -> {
            try {
                List<StockPrice> filteredPrices = request.getSymbolList().stream()
                        .map(key -> redisTemplate.opsForValue().get(key))
                        .filter(java.util.Objects::nonNull)
                        .toList();

                StockPriceUpdate update = StockPriceUpdate.newBuilder()
                        .addAllPrices(filteredPrices)
                        .build();

                responseObserver.onNext(update);
            } catch (Exception e) {
                responseObserver.onError(e);
            }
        }, 0, 1, TimeUnit.SECONDS);

        if (responseObserver instanceof ServerCallStreamObserver) {
            ServerCallStreamObserver<StockPriceUpdate> serverObserver = (ServerCallStreamObserver<StockPriceUpdate>) responseObserver;
            serverObserver.setOnCancelHandler(() -> {
                future.cancel(true);
                System.out.println("Client unsubscribed from price updates.");
            });
        } else {
            responseObserver.onCompleted();
        }
        
    }
}
