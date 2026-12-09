import readinessImage from "../assets/projects/project-readiness-index.png";
import residentialImage from "../assets/projects/project-residential-app.png";
import { en } from "../i18n/en";

export const projects = [
  {
    ...en.portfolio.projects[0],
    image: readinessImage,
  },
  {
    ...en.portfolio.projects[1],
    image: residentialImage,
  },
];
