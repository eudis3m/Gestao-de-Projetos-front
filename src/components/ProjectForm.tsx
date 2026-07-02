import { FormEvent, useMemo, useState } from "react";
import { CalendarDays, FileText, Landmark, Save, Type, X } from "lucide-react";
import { Project, ProjectInput, validateProjectInput } from "../domain/project";

type ProjectFormProps = {
  project?: Project | null;
  isSubmitting: boolean;
  onSubmit(input: ProjectInput): Promise<void> | void;
  onClose(): void;
};

const emptyInput: ProjectInput = {
  name: "",
  startDate: "",
  endDate: "",
  budget: 0,
  description: "",
};

export function ProjectForm({ project, isSubmitting, onSubmit, onClose }: ProjectFormProps) {
  const initialValue = useMemo<ProjectInput>(
    () =>
      project
        ? {
            name: project.name,
            startDate: project.startDate,
            endDate: project.endDate,
            budget: project.budget,
            description: project.description,
          }
        : emptyInput,
    [project],
  );
  const [form, setForm] = useState<ProjectInput>(initialValue);
  const [errors, setErrors] = useState<Partial<Record<keyof ProjectInput, string>>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateProjectInput(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    await onSubmit(form);
  }

  return (
    <div className="modalBackdrop" role="presentation">
      <section className="modalPanel" role="dialog" aria-modal="true" aria-labelledby="project-form-title">
        <header className="modalHeader">
          <div>
            <p className="eyebrow">{project ? "Editar cadastro" : "Novo cadastro"}</p>
            <h2 id="project-form-title">{project ? "Editar projeto" : "Criar projeto"}</h2>
          </div>
          <button className="iconButton" type="button" onClick={onClose} aria-label="Fechar formulário">
            <X size={18} />
          </button>
        </header>

        <form className="projectForm" onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span>
              <Type size={16} />
              Nome
            </span>
            <input
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              placeholder="Ex.: Plataforma de atendimento"
            />
            {errors.name && <small>{errors.name}</small>}
          </label>

          <div className="formGrid">
            <label className="field">
              <span>
                <CalendarDays size={16} />
                Data de início
              </span>
              <input
                type="date"
                value={form.startDate}
                onChange={(event) => setForm((current) => ({ ...current, startDate: event.target.value }))}
              />
              {errors.startDate && <small>{errors.startDate}</small>}
            </label>

            <label className="field">
              <span>
                <CalendarDays size={16} />
                Previsão de término
              </span>
              <input
                type="date"
                value={form.endDate}
                onChange={(event) => setForm((current) => ({ ...current, endDate: event.target.value }))}
              />
              {errors.endDate && <small>{errors.endDate}</small>}
            </label>
          </div>

          <label className="field">
            <span>
              <Landmark size={16} />
              Orçamento total
            </span>
            <input
              type="number"
              min="0"
              step="1000"
              value={form.budget || ""}
              onChange={(event) => setForm((current) => ({ ...current, budget: Number(event.target.value) }))}
              placeholder="100000"
            />
            {errors.budget && <small>{errors.budget}</small>}
          </label>

          <label className="field">
            <span>
              <FileText size={16} />
              Descrição
            </span>
            <textarea
              value={form.description}
              onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
              rows={5}
              placeholder="Descreva objetivo, escopo e principais entregas."
            />
            {errors.description && <small>{errors.description}</small>}
          </label>

          <footer className="modalActions">
            <button className="ghostButton" type="button" onClick={onClose}>
              Cancelar
            </button>
            <button className="primaryButton" type="submit" disabled={isSubmitting}>
              <Save size={17} />
              {isSubmitting ? "Salvando..." : "Salvar"}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}
