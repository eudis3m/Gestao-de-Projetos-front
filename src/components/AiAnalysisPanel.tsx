import { Bot, Sparkles, X } from "lucide-react";
import { AiAnalysis, Project } from "../domain/project";

type AiAnalysisPanelProps = {
  project: Project;
  analysis: AiAnalysis | null;
  isLoading: boolean;
  onGenerate(): void;
  onClose(): void;
};

export function AiAnalysisPanel({ project, analysis, isLoading, onGenerate, onClose }: AiAnalysisPanelProps) {
  return (
    <aside className="analysisPanel" aria-label="Análise com IA">
      <header className="analysisHeader">
        <div>
          <p className="eyebrow">Análise inteligente</p>
          <h2>{project.name}</h2>
        </div>
        <button className="iconButton" type="button" onClick={onClose} aria-label="Fechar análise">
          <X size={18} />
        </button>
      </header>

      <button className="primaryButton fullWidth" type="button" onClick={onGenerate} disabled={isLoading}>
        <Sparkles size={17} />
        {isLoading ? "Gerando análise..." : "Solicitar análise"}
      </button>

      {!analysis && !isLoading && (
        <div className="analysisEmpty">
          <Bot size={30} />
          <p>Solicite a análise para visualizar resumo, pontos de atenção e recomendação executiva.</p>
        </div>
      )}

      {isLoading && (
        <div className="analysisEmpty">
          <Sparkles size={30} />
          <p>Preparando leitura executiva do projeto.</p>
        </div>
      )}

      {analysis && !isLoading && (
        <div className="analysisContent">
          <section>
            <h3>Resumo do projeto</h3>
            <p>{analysis.summary}</p>
          </section>
          <section>
            <h3>Pontos de atenção</h3>
            <ul>
              {analysis.attentionPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Recomendação executiva</h3>
            <p>{analysis.executiveRecommendation}</p>
          </section>
        </div>
      )}
    </aside>
  );
}
