import { DOCUMENT_TYPE_LABELS } from "@/lib/documentTemplates";
import { listDocuments } from "@/lib/documentRepository";
import type { DocumentType } from "@/lib/types";

export default async function DocumentsPage() {
  const documents = await listDocuments();
  return <main>
    <h1>Documents</h1>
    {documents.length === 0 ? <p>No documents generated yet.</p> : documents.map((doc: any) => <article key={doc.id}>
      <h2>{doc.title} v{doc.version}</h2>
      <p>Type: {DOCUMENT_TYPE_LABELS[doc.document_type as DocumentType]}</p>
      <p>Demand: {doc.demands?.title ?? doc.demand_id}</p>
      <details>
        <summary>Preview Markdown</summary>
        <pre>{doc.content_markdown}</pre>
      </details>
    </article>)}
  </main>;
}
