import { generateDemandDocument } from "@/app/actions";
import { DOCUMENT_TYPE_LABELS } from "@/lib/documentTemplates";
import { listDemandDocuments } from "@/lib/documentRepository";
import type { DocumentType } from "@/lib/types";

export default async function DemandDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const documents = await listDemandDocuments(id);
  const types = Object.entries(DOCUMENT_TYPE_LABELS) as [DocumentType, string][];

  return <main>
    <h1>Demand documents</h1>
    <form action={generateDemandDocument}>
      <input type="hidden" name="demandId" value={id} />
      <label>Document type <select name="documentType">{types.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <button type="submit">Generate new version</button>
    </form>
    <section>
      <h2>Generated documents</h2>
      {documents.length === 0 ? <p>No documents generated yet.</p> : documents.map((doc: any) => <article key={doc.id}>
        <h3>{doc.title} v{doc.version}</h3>
        <p>{DOCUMENT_TYPE_LABELS[doc.document_type as DocumentType]}</p>
        <details>
          <summary>Preview Markdown</summary>
          <pre>{doc.content_markdown}</pre>
        </details>
      </article>)}
    </section>
  </main>;
}
