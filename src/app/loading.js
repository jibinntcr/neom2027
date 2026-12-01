export default function Loading() {
  return (
    <div
      className="neom-page-loader"
      aria-hidden="true"
    >
      <div className="neom-loader-backdrop-grid" aria-hidden="true" />

      <div className="neom-loader-center">
        <div className="neom-loader-3d-ring" aria-hidden="true">
          <div className="neom-loader-n-stage">
            <img
              src="/assets/neom-icon-n.png"
              alt=""
              className="neom-loader-n-piece neom-loader-n-piece--1"
              width="64"
              height="80"
            />
          </div>
        </div>

        <div className="neom-loader-wordmark" aria-hidden="true">
          <img
            src="/assets/neom-wordmark-dark.png"
            alt=""
            className="neom-loader-wordmark-img"
            width="186"
            height="66"
          />
        </div>

        <div className="neom-loader-progress-track" aria-hidden="true">
          <div className="neom-loader-progress-bar" />
        </div>
      </div>
    </div>
  );
}
