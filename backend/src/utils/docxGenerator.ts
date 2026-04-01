import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  BorderStyle,
  AlignmentType,
  VerticalAlign,
  WidthType,
  PageBreak,
} from 'docx';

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
 * Generate a professional DOCX document from Form5W2H data
 */
export async function generateDOCX(
  projectData: ProjectData,
  documentMetadata: DocumentMetadata
): Promise<Buffer> {
  const doc = new Document({
    sections: [
      {
        children: [
          // Title
          new Paragraph({
            text: 'PROJECT SCOPE DOCUMENT',
            style: 'Heading1',
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            thematicBreak: false,
          }),

          // Subtitle with generation date
          new Paragraph({
            text: `Generated: ${formatDate(documentMetadata.generatedAt)}`,
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
            style: 'Normal',
          }),

          // Project Information Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                cells: [
                  createTableCell('Project ID'),
                  createTableCell(documentMetadata.projectId),
                ],
              }),
              new TableRow({
                cells: [
                  createTableCell('Project Name'),
                  createTableCell(documentMetadata.projectName),
                ],
              }),
              new TableRow({
                cells: [
                  createTableCell('Manager'),
                  createTableCell(documentMetadata.managerName),
                ],
              }),
              new TableRow({
                cells: [
                  createTableCell('Date'),
                  createTableCell(formatDate(documentMetadata.generatedAt)),
                ],
              }),
            ],
          }),

          new Paragraph({ text: '', spacing: { after: 400 } }),

          // 5W2H Sections
          createSection('WHAT (O QUÊ)', projectData.metadata.what),
          new Paragraph({ text: '', spacing: { after: 200 } }),

          createSection('WHY (POR QUÊ)', projectData.metadata.why),
          new Paragraph({ text: '', spacing: { after: 200 } }),

          createSection(
            'WHEN (QUANDO)',
            `Start: ${formatDate(projectData.metadata.startDate)}\n` +
              `End: ${formatDate(projectData.metadata.endDate)}\n` +
              `Duration: ${calculateDuration(projectData.metadata.startDate, projectData.metadata.endDate)} days`
          ),
          new Paragraph({ text: '', spacing: { after: 200 } }),

          createSection('WHERE (ONDE)', projectData.metadata.where),
          new Paragraph({ text: '', spacing: { after: 200 } }),

          createSection('WHO (QUEM)', `Stakeholders: ${projectData.metadata.who.join(', ')}`),
          new Paragraph({ text: '', spacing: { after: 200 } }),

          createSection('HOW (COMO)', projectData.metadata.how),
          new Paragraph({ text: '', spacing: { after: 200 } }),

          createSection('HOW MUCH (QUANTO)', `Budget: $${formatCurrency(projectData.metadata.howMuch)}`),
          new Paragraph({ text: '', spacing: { after: 600 } }),

          // Footer with metadata
          new Paragraph({
            text: `Generated: ${formatDateTime(documentMetadata.generatedAt)}`,
            style: 'Normal',
            spacing: { before: 200 },
            border: {
              top: {
                color: 'CCCCCC',
                space: 1,
                style: BorderStyle.SINGLE,
                size: 6,
              },
            },
          }),

          new Paragraph({
            text: `Document Version: ${documentMetadata.version}`,
            style: 'Normal',
          }),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  return buffer;
}

/**
 * Create a styled section heading with content
 */
function createSection(title: string, content: string): Paragraph {
  return new Paragraph({
    children: [
      new TextRun({
        text: `${title}\n`,
        bold: true,
        size: 24,
        color: '000000',
      }),
      new TextRun({
        text: content,
        size: 20,
        color: '333333',
      }),
    ],
    spacing: { after: 200 },
  });
}

/**
 * Create a styled table cell
 */
function createTableCell(text: string, isHeader = false): TableCell {
  return new TableCell({
    children: [
      new Paragraph({
        text: text,
        style: 'Normal',
        bold: isHeader,
      }),
    ],
    shading: isHeader
      ? {
          fill: 'F0F0F0',
          type: 'clear',
          color: 'auto',
        }
      : undefined,
    verticalAlign: VerticalAlign.CENTER,
    margins: {
      top: 100,
      bottom: 100,
      left: 100,
      right: 100,
    },
  });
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
