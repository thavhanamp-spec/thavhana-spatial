export default function Footer() {
  return (
    <footer className="bg-slate-950 py-14 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 md:flex-row">
        <div>
          <h3 className="text-2xl font-bold text-white">
            Thavhana Spatial
          </h3>

          <p className="mt-3 max-w-md text-slate-400">
            Turning geospatial data into strategic decisions through
            GIS, Earth Observation and Environmental Intelligence.
          </p>
        </div>

        <div className="text-center md:text-right">
          <p>© 2026 Thavhana Spatial</p>

          <p className="mt-2 text-slate-500">
            Remote Consulting Worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}