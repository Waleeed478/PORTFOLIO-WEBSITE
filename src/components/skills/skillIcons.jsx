import { siDocker, siFastapi, siN8n } from 'simple-icons';
import { BrainCircuit, Database, FileSearch } from 'lucide-react';

/** Monochrome brand mark from simple-icons (CC0), 24×24 viewBox. */
function BrandIcon({ icon, className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d={icon.path} />
    </svg>
  );
}

const line = (Icon) =>
  function LineIcon({ className }) {
    return <Icon className={className} strokeWidth={1.5} aria-hidden="true" focusable="false" />;
  };

/** Concepts (RAG, LLMs, SQL) have no single brand mark, so they use line icons. */
export const SKILL_ICONS = {
  n8n: ({ className }) => <BrandIcon icon={siN8n} className={className} />,
  docker: ({ className }) => <BrandIcon icon={siDocker} className={className} />,
  fastapi: ({ className }) => <BrandIcon icon={siFastapi} className={className} />,
  rag: line(FileSearch),
  llms: line(BrainCircuit),
  sql: line(Database),
};
