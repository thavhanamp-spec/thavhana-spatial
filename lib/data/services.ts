import { Service } from "../types/service";
import {
  Globe,
  Satellite,
  Trees,
  Database,
  FileText,
  GraduationCap,
} from "lucide-react";

export const services: Service[] = [
  {
    title: "Geospatial Analysis",
    icon: Globe,

    short:
      "Advanced GIS analysis for planning, decision support and spatial modelling.",

    description:
      "Spatial modelling, suitability analysis, cartography, geoprocessing, web mapping and spatial decision support.",

    technologies: [
      "ArcGIS Pro",
      "QGIS",
      "PostGIS",
      "Python",
      "GeoPandas",
    ],
  },

  {
    title: "Earth Observation",

    icon: Satellite,

    short:
      "Satellite imagery analysis using optical and radar datasets.",

    description:
      "Sentinel-1, Sentinel-2, SAR analysis, land cover mapping, vegetation monitoring and change detection.",

    technologies: [
      "Sentinel-1",
      "Sentinel-2",
      "Google Earth Engine",
      "SNAP",
    ],
  },

  {
    title: "Environmental Intelligence",

    icon: Trees,

    short:
      "Supporting climate and biodiversity decision-making.",

    description:
      "Forest monitoring, biodiversity assessment, ecosystem mapping and environmental reporting.",

    technologies: [
      "Climate Data",
      "Copernicus",
      "Remote Sensing",
    ],
  },

  {
    title: "Scientific Data",

    icon: Database,

    short:
      "Research data management and FAIR data implementation.",

    description:
      "Metadata standards, scientific workflows, repositories and data governance.",

    technologies: [
      "FAIR",
      "Metadata",
      "Data Management",
    ],
  },

  {
    title: "Research & Technical Writing",

    icon: FileText,

    short:
      "Scientific communication for research and consulting.",

    description:
      "Technical reports, grant proposals, scientific editing and documentation.",

    technologies: [
      "Reports",
      "Publications",
      "Grant Writing",
    ],
  },

  {
    title: "Training & Advisory",

    icon: GraduationCap,

    short:
      "Building technical capacity in GIS and Earth Observation.",

    description:
      "Professional training, workshops and strategic advisory services.",

    technologies: [
      "Training",
      "Workshops",
      "Consulting",
    ],
  },
];