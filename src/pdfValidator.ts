const MAX_PDF_LIMIT = 2000;

export { MAX_PDF_LIMIT };

export class PdfLimitError extends Error {
  constructor(count: number) {
    super(`Límite excedido: ${count}/${MAX_PDF_LIMIT} PDFs`);
    this.name = 'PdfLimitError';
    Object.setPrototypeOf(this, PdfLimitError.prototype);
  }
}

export function validatePdfCount(count: number): void {
  if (count > MAX_PDF_LIMIT) {
    throw new PdfLimitError(count);
  }
}

export function validatePdfFiles(files: { length: number } | File[] | FileList): void {
  const count = (files as { length: number }).length;
  validatePdfCount(count);

  // Additional validation: check if all files are PDFs
  if (Array.isArray(files) || files instanceof FileList) {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.type !== 'application/pdf') {
        throw new Error(`Archivo ${i + 1} no es un PDF válido. Tipo: ${file.type}`);
      }
    }
  }
}