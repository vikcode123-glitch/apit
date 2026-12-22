import mongoose from "mongoose";

export function getHealthStatus() {
  const databaseConnected =
    mongoose.connection.readyState === 1;

  return {
    status: databaseConnected ? "UP" : "DOWN",
    server: "UP",
    database: databaseConnected ? "UP" : "DOWN",
    timestamp: new Date().toISOString()
  };
}