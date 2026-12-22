import {
  useGetHealthQuery
} from "../services/api";

import StatusBadge from "../components/atoms/StatusBadge";

export default function HealthPage() {
  const {
    data,
    error,
    isLoading,
    refetch
  } = useGetHealthQuery();

  const health = data ?? (
    error &&
    "data" in error &&
    error.status === 503
      ? error.data as typeof data
      : undefined
  );

  return (
    <section>
      <h1>System Health</h1>

      <p className="muted">
        Server and database availability
      </p>

      {isLoading && (
        <p role="status">Checking system health...</p>
      )}

      {error && !health && (
        <div className="panel" role="alert">
          Could not connect to the server.
        </div>
      )}

      {health && (
        <div className="health-grid">
          <div className="panel">
            <h3>Backend Server</h3>
            <StatusBadge status={health.server} />
          </div>

          <div className="panel">
            <h3>MongoDB Database</h3>
            <StatusBadge status={health.database} />
          </div>

          <div className="panel">
            <h3>Overall Status</h3>
            <StatusBadge status={health.status} />
          </div>
        </div>
      )}

      <button
        className="primary-button"
        onClick={() => refetch()}
      >
        Refresh status
      </button>
    </section>
  );
}