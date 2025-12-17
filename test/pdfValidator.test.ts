import { expect } from 'chai';
import { validatePdfCount, PdfLimitError, validatePdfFiles, MAX_PDF_LIMIT } from '../src/pdfValidator';

describe('pdfValidator', () => {
  describe('validatePdfCount', () => {
    it('should not throw for count <= MAX_PDF_LIMIT', () => {
      expect(() => validatePdfCount(MAX_PDF_LIMIT)).not.to.throw();
      expect(() => validatePdfCount(0)).not.to.throw();
    });

    it('should throw PdfLimitError for count > MAX_PDF_LIMIT', () => {
      expect(() => validatePdfCount(MAX_PDF_LIMIT + 1)).to.throw(PdfLimitError);
    });

    it('should have correct error message', () => {
      try {
        validatePdfCount(MAX_PDF_LIMIT + 1);
      } catch (err) {
        expect(err).to.be.instanceOf(PdfLimitError);
        expect((err as PdfLimitError).message).to.equal(`Límite excedido: ${MAX_PDF_LIMIT + 1}/${MAX_PDF_LIMIT} PDFs`);
      }
    });
  });

  describe('validatePdfFiles', () => {
    it('should not throw for valid length', () => {
      const files = { length: MAX_PDF_LIMIT };
      expect(() => validatePdfFiles(files)).not.to.throw();
    });

    it('should throw for invalid length', () => {
      const files = { length: MAX_PDF_LIMIT + 1 };
      expect(() => validatePdfFiles(files)).to.throw(PdfLimitError);
    });
  });
});