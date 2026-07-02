import { AiAnalysis, Project, ProjectInput } from "../domain/project";

const apiBaseUrl = "http://localhost:3000";

export type ProjectGateway = {
  list(): Promise<Project[]>;
  create(input: ProjectInput): Promise<Project>;
  update(id: string, input: ProjectInput): Promise<Project>;
  remove(id: string): Promise<void>;
  advanceStatus(id: string): Promise<Project>;
  cancel(id: string): Promise<Project>;
  generateAiAnalysis(id: string): Promise<AiAnalysis>;
};

export const projectGateway: ProjectGateway = {
  list() {
    return request<Project[]>("/projects");
  },

  create(input) {
    return request<Project>("/projects", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },

  update(id, input) {
    return request<Project>(`/projects/${id}`, {
      method: "PATCH",
      body: JSON.stringify(input),
    });
  },

  remove(id) {
    return request<void>(`/projects/${id}`, {
      method: "DELETE",
    });
  },

  advanceStatus(id) {
    return request<Project>(`/projects/${id}/status/advance`, {
      method: "PATCH",
    });
  },

  cancel(id) {
    return request<Project>(`/projects/${id}/status/cancel`, {
      method: "PATCH",
    });
  },

  generateAiAnalysis(id) {
    return request<AiAnalysis>(`/projects/${id}/ai-analysis`);
  },
};

async function request<T>(path: string, init: RequestInit = {}) {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init.headers,
    },
  });

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

async function getErrorMessage(response: Response) {
  try {
    const payload = (await response.json()) as { message?: string | string[]; error?: string };

    if (Array.isArray(payload.message)) {
      return payload.message.join(" ");
    }

    return payload.message ?? payload.error ?? "Não foi possível concluir a ação.";
  } catch {
    return "Não foi possível concluir a ação.";
  }
}
