import Badge from "../ui/Badge";
import {
  Globe,
  Satellite,
 Trees,
  Database,
 Map,
  Radar,
} from "lucide-react";

export default function HeroGraphic() {
  return (
    <div className="relative">

      <div className="absolute inset-0 rounded-3xl bg-emerald-500/20 blur-3xl" />

      <div className="relative rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl shadow-2xl">

        <div className="mb-8 flex items-center justify-between">

          <h3 className="text-xl font-semibold text-white">
            Geospatial Intelligence
          </h3>

          <Badge>Live Workflow</Badge>

        </div>

        <div className="grid grid-cols-2 gap-5">

          <div className="rounded-2xl bg-slate-800/80 p-6">

            <Satellite
              className="mb-4 text-emerald-400"
              size={36}
            />

            <h4 className="font-semibold text-white">
              Earth Observation
            </h4>

            <p className="mt-2 text-sm text-slate-300">
              Satellite imagery
            </p>

          </div>

          <div className="rounded-2xl bg-slate-800/80 p-6">

            <Map
              className="mb-4 text-emerald-400"
              size={36}
            />

            <h4 className="font-semibold text-white">
              GIS Analysis
            </h4>

            <p className="mt-2 text-sm text-slate-300">
              Spatial modelling
            </p>

          </div>

          <div className="rounded-2xl bg-slate-800/80 p-6">

            <Trees
              className="mb-4 text-emerald-400"
              size={36}
            />

            <h4 className="font-semibold text-white">
              Environment
            </h4>

            <p className="mt-2 text-sm text-slate-300">
              Forest monitoring
            </p>

          </div>

          <div className="rounded-2xl bg-slate-800/80 p-6">

            <Database
              className="mb-4 text-emerald-400"
              size={36}
            />

            <h4 className="font-semibold text-white">
              Scientific Data
            </h4>

            <p className="mt-2 text-sm text-slate-300">
              FAIR workflows
            </p>

          </div>

        </div>

        <div className="mt-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 p-6">

          <div className="flex items-center gap-4">

            <Globe className="text-white" />

            <div>

              <h4 className="font-semibold text-white">
                International Consulting
              </h4>

              <p className="text-emerald-100">
                Remote collaboration with organisations worldwide
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}