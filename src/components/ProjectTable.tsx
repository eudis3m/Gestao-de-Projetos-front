import { Bot, Edit, Eye, MoreHorizontal, Plus, Trash2 } from "lucide-react";
import { Project, canDeleteProject } from "../domain/project";
import { formatCurrency, formatDate } from "../utils/formatters";

type ProjectTableProps = {
  projects: Project[];
  isLoading: boolean;
  onCreate(): void;
  onEdit(project: Project): void;
  onDetails(project: Project): void;
  onDelete(project: Project): void;
  onAnalysis(project: Project): void;
};

export function ProjectTable({
  projects,
  isLoading,
  onCreate,
  onEdit,
  onDetails,
  onDelete,
  onAnalysis,
}: ProjectTableProps) {
  if (isLoading) {
    return (
      <section className="emptyState">
        <MoreHorizontal size={28} />
        <h2>Carregando projetos</h2>
        <p>Buscando os dados do cadastro.</p>
      </section>
    );
  }

  if (projects.length === 0) {
    return (
      <section className="emptyState">
        <Plus size={28} />
        <h2>Nenhum projeto cadastrado</h2>
        <p>Crie o primeiro projeto para acompanhar status, risco e análise executiva.</p>
        <button className="primaryButton" type="button" onClick={onCreate}>
          <Plus size={18} />
          Criar projeto
        </button>
      </section>
    );
  }

  return (
    <div className="tableWrap">
      <table>
        <thead>
          <tr>
            <th>Projeto</th>
            <th>Status</th>
            <th>Risco</th>
            <th>Orçamento</th>
            <th>Início</th>
            <th>Término</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.id}>
              <td>
                <button className="linkButton" type="button" onClick={() => onDetails(project)}>
                  {project.name}
                </button>
                <span className="mutedText">{project.id}</span>
              </td>
              <td>
                <span className={`statusBadge status-${slug(project.status)}`}>{project.status}</span>
              </td>
              <td>
                <span className={`riskBadge risk-${slug(project.risk)}`}>{project.risk}</span>
              </td>
              <td>{formatCurrency(project.budget)}</td>
              <td>{formatDate(project.startDate)}</td>
              <td>{formatDate(project.endDate)}</td>
              <td>
                <div className="tableActions">
                  <button className="iconButton" type="button" onClick={() => onDetails(project)} aria-label="Abrir detalhes">
                    <Eye size={17} />
                  </button>
                  <button className="iconButton" type="button" onClick={() => onEdit(project)} aria-label="Editar projeto">
                    <Edit size={17} />
                  </button>
                  <button className="iconButton" type="button" onClick={() => onAnalysis(project)} aria-label="Solicitar análise com IA">
                    <Bot size={17} />
                  </button>
                  <button
                    className="iconButton danger"
                    type="button"
                    onClick={() => onDelete(project)}
                    disabled={!canDeleteProject(project)}
                    aria-label="Remover projeto"
                    title={!canDeleteProject(project) ? "Não permitido para este status" : "Remover projeto"}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function slug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, "-");
}
