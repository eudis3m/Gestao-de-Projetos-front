export const projectStatuses = ["Em análise", "Aprovado", "Em andamento", "Encerrado", "Cancelado"] as const;

export type ProjectStatus = (typeof projectStatuses)[number];
export type ProjectRisk = "Baixo" | "Médio" | "Alto";

export type Project = {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  budget: number;
  description: string;
  status: ProjectStatus;
  risk: ProjectRisk;
  createdAt: string;
  updatedAt: string;
};

export type ProjectInput = {
  name: string;
  startDate: string;
  endDate: string;
  budget: number;
  description: string;
};

export type AiAnalysis = {
  summary: string;
  attentionPoints: string[];
  executiveRecommendation: string;
};

export const nextStatusByCurrent: Partial<Record<ProjectStatus, ProjectStatus>> = {
  "Em análise": "Aprovado",
  Aprovado: "Em andamento",
  "Em andamento": "Encerrado",
};

export function canDeleteProject(project: Project) {
  return project.status !== "Em andamento" && project.status !== "Encerrado";
}

export function canAdvanceProject(project: Project) {
  return Boolean(nextStatusByCurrent[project.status]);
}

export function canCancelProject(project: Project) {
  return project.status !== "Cancelado" && project.status !== "Encerrado";
}

export function getNextStatus(project: Project) {
  return nextStatusByCurrent[project.status] ?? null;
}

export function validateProjectInput(input: ProjectInput) {
  const errors: Partial<Record<keyof ProjectInput, string>> = {};

  if (!input.name.trim()) {
    errors.name = "Informe o nome do projeto.";
  }

  if (!input.startDate) {
    errors.startDate = "Informe a data de início.";
  }

  if (!input.endDate) {
    errors.endDate = "Informe a previsão de término.";
  }

  if (input.startDate && input.endDate && input.endDate < input.startDate) {
    errors.endDate = "A previsão de término deve ser posterior ao início.";
  }

  if (!Number.isFinite(input.budget) || input.budget <= 0) {
    errors.budget = "Informe um orçamento maior que zero.";
  }

  if (!input.description.trim()) {
    errors.description = "Informe uma descrição.";
  }

  return errors;
}
