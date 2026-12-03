import {
  CodeXmlIcon,
  GraduationCapIcon,
  TargetIcon,
  type LucideIcon,
} from "lucide-react";

export type AboutDetail = {
  icon: LucideIcon;
  label: string;
  value: string;
};

export const details: AboutDetail[] = [
  {
    icon: GraduationCapIcon,
    label: "Formação",
    value: "Engenharia de Software",
  },
  {
    icon: CodeXmlIcon,
    label: "Área de interesse",
    value: "Desenvolvimento Full Stack",
  },
  {
    icon: TargetIcon,
    label: "Foco atual",
    value: "Aprendizado e projetos pessoais",
  },
];
