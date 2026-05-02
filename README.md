# Webhook Delivery Engine

## Setup

npm install

## Run

npm start

## Features

- Event ingestion API
- Background worker for delivery
- Retry logic: 30s → 5m → 30m
- HMAC SHA256 signature
- Event status tracking

## APIs

POST /events  
GET /events  
GET /events/:id  
POST /events/:id/retry

## Retry Logic

- Immediate attempt
- Retry after 30s, 5min, 30min
- After 3 failures → marked as dead

## HMAC

Each request includes:
X-Webhook-Signature header using SHA256

## Restart Behavior

Since in-memory storage is used, all events are lost on restart.
