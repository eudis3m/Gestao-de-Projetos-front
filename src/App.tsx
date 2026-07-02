import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, BarChart3, Bot, Plus, Search, ShieldCheck } from "lucide-react";
import { AiAnalysis, Project, ProjectInput } from "./domain/project";
import { projectGateway } from "./services/projectGateway";
import { AiAnalysisPanel } from "./components/AiAnalysisPanel";
import { ProjectDetails } from "./components/ProjectDetails";
import { ProjectForm } from "./components/ProjectForm";
import { ProjectTable } from "./components/ProjectTable";
import { formatCurrency } from "./utils/formatters";

export function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formProject, setFormProject] = useState<Project | null | undefined>(undefined);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [analysisProjectId, setAnalysisProjectId] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AiAnalysis | null>(null);
  const [isAnalysisLoading, setIsAnalysisLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    void refreshProjects();
  }, []);

  const selectedProject = useMemo(
    () => projects.find((project) => project.id === selectedProjectId) ?? null,
    [projects, selectedProjectId],
  );

  const analysisProject = useMemo(
    () => projects.find((project) => project.id === analysisProjectId) ?? null,
    [analysisProjectId, projects],
  );

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return projects;
    }

    return projects.filter((project) =>
      [project.name, project.id, project.status, project.risk].some((value) => value.toLowerCase().includes(normalizedQuery)),
    );
  }, [projects, query]);

  const summary = useMemo(() => {
    const totalBudget = projects.reduce((total, project) => total + project.budget, 0);
    const highRisk = projects.filter((project) => project.risk === "Alto").length;
    const active = projects.filter((project) => project.status === "Em andamento").length;

    return { totalBudget, highRisk, active };
  }, [projects]);

  async function refreshProjects() {
    setIsLoading(true);
    try {
      setProjects(await projectGateway.list());
    } catch (error) {
      showToast(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSubmit(input: ProjectInput) {
    setIsSubmitting(true);
    try {
      if (formProject) {
        await projectGateway.update(formProject.id, input);
        showToast("Projeto atualizado.");
      } else {
        await projectGateway.create(input);
        showToast("Projeto criado com status Em análise.");
      }

      setFormProject(undefined);
      await refreshProjects();
    } catch (error) {
      showToast(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete(project: Project) {
    const confirmed = window.confirm(`Remover o projeto "${project.name}"?`);

    if (!confirmed) {
      return;
    }

    try {
      await projectGateway.remove(project.id);
      showToast("Projeto removido.");
      if (selectedProjectId === project.id) {
        setSelectedProjectId(null);
      }
      await refreshProjects();
    } catch (error) {
      showToast(getErrorMessage(error));
    }
  }

  async function handleAdvance(project: Project) {
    try {
      await projectGateway.advanceStatus(project.id);
      showToast("Status avançado.");
      await refreshProjects();
    } catch (error) {
      showToast(getErrorMessage(error));
    }
  }

  async function handleCancel(project: Project) {
    try {
      await projectGateway.cancel(project.id);
      showToast("Projeto cancelado.");
      await refreshProjects();
    } catch (error) {
      showToast(getErrorMessage(error));
    }
  }

  async function handleGenerateAnalysis(project = analysisProject) {
    if (!project) {
      return;
    }

    setAnalysisProjectId(project.id);
    setIsAnalysisLoading(true);
    setAnalysis(null);

    try {
      setAnalysis(await projectGateway.generateAiAnalysis(project.id));
    } catch (error) {
      showToast(getErrorMessage(error));
    } finally {
      setIsAnalysisLoading(false);
    }
  }

  function openAnalysis(project: Project) {
    setAnalysisProjectId(project.id);
    setAnalysis(null);
    void handleGenerateAnalysis(project);
  }

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(null), 3200);
  }

  return (
    <main className="appShell">
      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Portfólio simplificado</p>
            <h1>Gestão de projetos</h1>
          </div>
          <button className="primaryButton" type="button" onClick={() => setFormProject(null)}>
            <Plus size={18} />
            Novo projeto
          </button>
        </header>

        <section className="summaryGrid" aria-label="Resumo dos projetos">
          <article className="metricCard">
            <BarChart3 size={20} />
            <div>
              <span>{projects.length}</span>
              <p>Projetos cadastrados</p>
            </div>
          </article>
          <article className="metricCard">
            <ShieldCheck size={20} />
            <div>
              <span>{summary.active}</span>
              <p>Em andamento</p>
            </div>
          </article>
          <article className="metricCard">
            <AlertTriangle size={20} />
            <div>
              <span>{summary.highRisk}</span>
              <p>Alto risco</p>
            </div>
          </article>
          <article className="metricCard">
            <Bot size={20} />
            <div>
              <span>{formatCurrency(summary.totalBudget)}</span>
              <p>Orçamento total</p>
            </div>
          </article>
        </section>

        <section className="contentHeader">
          <div>
            <h2>Projetos</h2>
            <p>Cadastro, consulta, edição, remoção e análise textual com apoio de IA.</p>
          </div>
          <label className="searchBox">
            <Search size={17} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por nome, ID, status ou risco"
            />
          </label>
        </section>

        <ProjectTable
          projects={filteredProjects}
          isLoading={isLoading}
          onCreate={() => setFormProject(null)}
          onEdit={(project) => setFormProject(project)}
          onDetails={(project) => setSelectedProjectId(project.id)}
          onDelete={handleDelete}
          onAnalysis={openAnalysis}
        />
      </section>

      {selectedProject && (
        <ProjectDetails
          project={selectedProject}
          onClose={() => setSelectedProjectId(null)}
          onEdit={(project) => setFormProject(project)}
          onDelete={handleDelete}
          onAdvance={handleAdvance}
          onCancel={handleCancel}
          onAnalysis={openAnalysis}
        />
      )}

      {analysisProject && (
        <AiAnalysisPanel
          project={analysisProject}
          analysis={analysis}
          isLoading={isAnalysisLoading}
          onGenerate={() => void handleGenerateAnalysis()}
          onClose={() => {
            setAnalysisProjectId(null);
            setAnalysis(null);
          }}
        />
      )}

      {formProject !== undefined && (
        <ProjectForm
          project={formProject}
          isSubmitting={isSubmitting}
          onSubmit={handleSubmit}
          onClose={() => setFormProject(undefined)}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </main>
  );
}

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Não foi possível concluir a ação.";
}
