import PDFDocument from 'pdfkit';
import { Readable } from 'stream';

export interface Form5W2HData {
  what: string;
  why: string;
  startDate: Date;
  endDate: Date;
  where: string;
  who: string[];
  how: string;
  howMuch: number;
}

export interface ProjectData {
  id: string;
  name: string;
  metadata: Form5W2HData;
  createdAt: Date;
}

export interface DocumentMetadata {
  projectId: string;
  projectName: string;
  managerName: string;
  generatedAt: Date;
  version: number;
}

/**
 * Generate a professional PDF document from Form5W2H data
 */
export function generatePDF(
  projectData: ProjectData,
  documentMetadata: DocumentMetadata
): Buffer {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: 'A4',
        margin: 40,
        bufferPages: true,
      });

      const chunks: Buffer[] = [];

      doc.on('data', (chunk: Buffer) => chunks.push(chunk));
      doc.on('end', () => {
        resolve(Buffer.concat(chunks));
      });
      doc.on('error', reject);

      // Header
      const headerX = doc.page.margins.left;
      const headerY = 40;

      doc.fontSize(24).font('Helvetica-Bold').text('PROJECT SCOPE DOCUMENT', headerX, headerY);
      doc.fontSize(11).font('Helvetica').text(`Generated: ${formatDate(documentMetadata.generatedAt)}`, {
        align: 'right',
      });

      // Add horizontal line
      doc.moveTo(headerX, headerY + 35).lineTo(doc.page.width - 40, headerY + 35).stroke();

      // Project Info Section
      const infoY = headerY + 60;
      doc.fontSize(11).font('Helvetica');

      doc.text(`Project ID: ${documentMetadata.projectId}`, headerX, infoY);
      doc.text(`Project Name: ${documentMetadata.projectName}`, headerX, infoY + 20);
      doc.text(`Manager: ${documentMetadata.managerName}`, headerX, infoY + 40);
      doc.text(`Date: ${formatDate(documentMetadata.generatedAt)}`, headerX, infoY + 60);

      // Divider
      const dividerY = infoY + 90;
      doc.moveTo(headerX, dividerY).lineTo(doc.page.width - 40, dividerY).stroke();

      // 5W2H Sections
      let currentY = dividerY + 30;

      // WHAT
      currentY = addSection(doc, 'WHAT (O QUÊ)', projectData.metadata.what, headerX, currentY);

      // WHY
      currentY = addSection(doc, 'WHY (POR QUÊ)', projectData.metadata.why, headerX, currentY);

      // WHEN
      const whenText =
        `Start: ${formatDate(projectData.metadata.startDate)}\n` +
        `End: ${formatDate(projectData.metadata.endDate)}\n` +
        `Duration: ${calculateDuration(projectData.metadata.startDate, projectData.metadata.endDate)} days`;
      currentY = addSection(doc, 'WHEN (QUANDO)', whenText, headerX, currentY);

      // WHERE
      currentY = addSection(doc, 'WHERE (ONDE)', projectData.metadata.where, headerX, currentY);

      // WHO
      const whoText = projectData.metadata.who.join(', ');
      currentY = addSection(doc, 'WHO (QUEM)', `Stakeholders: ${whoText}`, headerX, currentY);

      // HOW
      currentY = addSection(doc, 'HOW (COMO)', projectData.metadata.how, headerX, currentY);

      // HOW MUCH
      const howMuchText = `Budget: $${formatCurrency(projectData.metadata.howMuch)}`;
      currentY = addSection(doc, 'HOW MUCH (QUANTO)', howMuchText, headerX, currentY);

      // Footer
      const footerY = doc.page.height - 60;
      doc.fontSize(9).font('Helvetica').fillColor('#666666');
      doc.text(`Generated: ${formatDateTime(documentMetadata.generatedAt)}`, headerX, footerY);
      doc.text(`Document Version: ${documentMetadata.version}`, headerX, footerY + 15);

      // Page numbers
      const pages = doc.bufferedPageRange().count;
      for (let i = 0; i < pages; i++) {
        doc.switchToPage(i);
        doc.fontSize(9).fillColor('#999999').text(`Page ${i + 1} of ${pages}`, headerX, doc.page.height - 30, {
          align: 'center',
        });
      }

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * Add a section to the PDF document
 */
function addSection(doc: PDFKit.PDFDocument, title: string, content: string, x: number, y: number): number {
  const maxWidth = doc.page.width - 80;

  // Section title
  doc.fontSize(12).font('Helvetica-Bold').fillColor('#000000').text(title, x, y);

  // Section content
  doc.fontSize(10).font('Helvetica').fillColor('#333333').text(content, x, y + 22, {
    width: maxWidth,
    align: 'left',
    lineGap: 4,
  });

  // Get height of rendered content
  const height = doc.heightOfString(content, { width: maxWidth, align: 'left', lineGap: 4 });

  // Divider line
  const nextY = y + 25 + height + 15;
  doc.moveTo(x, nextY).lineTo(doc.page.width - 40, nextY).stroke('#CCCCCC');

  return nextY + 15;
}

/**
 * Format date as DD/MM/YYYY
 */
function formatDate(date: Date): string {
  if (!date) return 'N/A';
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
}

/**
 * Format date and time
 */
function formatDateTime(date: Date): string {
  if (!date) return 'N/A';
  const d = new Date(date);
  const dateStr = formatDate(d);
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  return `${dateStr} ${hours}:${minutes}`;
}

/**
 * Calculate duration between two dates in days
 */
function calculateDuration(startDate: Date, endDate: Date): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

/**
 * Format currency with thousand separators
 */
function formatCurrency(amount: number): string {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
