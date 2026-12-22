import {
  getHealthStatus
} from "../services/health.service.js";

export function healthCheck(req, res) {
  const health = getHealthStatus();

  res
    .status(health.status === "UP" ? 200 : 503)
    .json(health);
}