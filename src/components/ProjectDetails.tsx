import { Bot, CheckCircle2, CircleX, Pencil, Trash2, X } from "lucide-react";
import { Project, canAdvanceProject, canCancelProject, canDeleteProject, getNextStatus } from "../domain/project";
import { formatCurrency, formatDate } from "../utils/formatters";

type ProjectDetailsProps = {
  project: Project;
  onClose(): void;
  onEdit(project: Project): void;
  onDelete(project: Project): void;
  onAdvance(project: Project): void;
  onCancel(project: Project): void;
  onAnalysis(project: Project): void;
};

export function ProjectDetails({
  project,
  onClose,
  onEdit,
  onDelete,
  onAdvance,
  onCancel,
  onAnalysis,
}: ProjectDetailsProps) {
  const nextStatus = getNextStatus(project);

  return (
    <aside className="detailsPanel" aria-label="Detalhes do projeto">
      <header className="detailsHeader">
        <div>
          <p className="eyebrow">{project.id}</p>
          <h2>{project.name}</h2>
        </div>
        <button className="iconButton" type="button" onClick={onClose} aria-label="Fechar detalhes">
          <X size={18} />
        </button>
      </header>

      <div className="detailsBadges">
        <span className="statusBadge">{project.status}</span>
        <span className="riskBadge">{project.risk} risco</span>
      </div>

      <dl className="detailsList">
        <div>
          <dt>Orçamento</dt>
          <dd>{formatCurrency(project.budget)}</dd>
        </div>
        <div>
          <dt>Data de início</dt>
          <dd>{formatDate(project.startDate)}</dd>
        </div>
        <div>
          <dt>Previsão de término</dt>
          <dd>{formatDate(project.endDate)}</dd>
        </div>
        <div>
          <dt>Descrição</dt>
          <dd>{project.description}</dd>
        </div>
      </dl>

      <div className="detailsActions">
        <button className="primaryButton" type="button" onClick={() => onAdvance(project)} disabled={!canAdvanceProject(project)}>
          <CheckCircle2 size={17} />
          {nextStatus ? `Avançar para ${nextStatus}` : "Sem avanço"}
        </button>
        <button className="secondaryButton" type="button" onClick={() => onCancel(project)} disabled={!canCancelProject(project)}>
          <CircleX size={17} />
          Cancelar projeto
        </button>
        <button className="secondaryButton" type="button" onClick={() => onAnalysis(project)}>
          <Bot size={17} />
          Gerar análise
        </button>
        <button className="ghostButton" type="button" onClick={() => onEdit(project)}>
          <Pencil size={17} />
          Editar
        </button>
        <button className="dangerButton" type="button" onClick={() => onDelete(project)} disabled={!canDeleteProject(project)}>
          <Trash2 size={17} />
          Remover
        </button>
      </div>
    </aside>
  );
}
