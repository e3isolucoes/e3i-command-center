"use server";

import { revalidatePath } from "next/cache";
import { generateAndSaveDocument } from "@/lib/documentRepository";
import type { DocumentType } from "@/lib/types";

export async function generateDemandDocument(formData: FormData) {
  const demandId = String(formData.get("demandId") ?? "");
  const documentType = String(formData.get("documentType") ?? "") as DocumentType;
  if (!demandId || !documentType) throw new Error("Demand and document type are required.");
  await generateAndSaveDocument(demandId, documentType);
  revalidatePath(`/demands/${demandId}`);
  revalidatePath("/documents");
}
