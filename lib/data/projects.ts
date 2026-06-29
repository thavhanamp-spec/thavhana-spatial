import { Project } from "../types/project";


export const projects: Project[] = [
  {
    title: "Forest Change Detection",
    category: "Earth Observation",
    description:
      "Monitoring forest disturbances using Sentinel-1 SAR imagery and automated change detection workflows.",

    technologies: [
      "Sentinel-1",
      "SAR",
      "Python",
      "SNAP",
    ],
  },

  {
    title: "Land Cover Mapping",
    category: "Remote Sensing",
    description:
      "Producing land cover classifications and environmental maps from satellite imagery.",

    technologies: [
      "Sentinel-2",
      "QGIS",
      "Google Earth Engine",
    ],
  },

  {
    title: "Spatial Decision Support",
    category: "GIS",

    description:
      "Developing GIS workflows that support environmental planning and infrastructure decisions.",

    technologies: [
      "ArcGIS Pro",
      "PostGIS",
      "Python",
    ],
  },

  {
    title: "Research Data Coordination",
    category: "Scientific Data",

    description:
      "Designing FAIR-compliant data management workflows for international research projects.",

    technologies: [
      "Metadata",
      "FAIR",
      "Data Management",
    ],
  },
];