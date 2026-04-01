import PDFDocument from 'pdfkit';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, PageBreak } from 'docx';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

interface Project5W2HData {
  what: string;
  why: string;
  startDate: string;
  endDate: string;
  where: string;
  who: string[];
  how: string;
  howMuch: number;
}

interface ProjectData {
  id: string;
  data: Project5W2HData;
  created_at: string;
}

export class DocumentService {
  /**
   * Generate PDF document from 5W2H project data
   */
  static generatePDF(projectData: ProjectData): Buffer {
    return new Promise((resolve, reject) => {
      const doc = new PDFDocument();
      const buffers: Buffer[] = [];

      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', reject);

      // Header
      doc.fontSize(20).font('Helvetica-Bold').text('PROJECT SCOPE DOCUMENT', { align: 'center' });
      doc.fontSize(10).text(`Generated: ${new Date().toISOString()}`, { align: 'center' });
      doc.moveDown();

      // Project Info
      doc.fontSize(12).font('Helvetica-Bold').text('Project Information');
      doc.fontSize(10).font('Helvetica')
        .text(`Project ID: ${projectData.id}`)
        .text(`Date: ${projectData.created_at}`);
      doc.moveDown();

      // 5W2H Sections
      const sections = [
        { title: 'WHAT (O QUÊ)', content: projectData.data.what },
        { title: 'WHY (POR QUÊ)', content: projectData.data.why },
        {
          title: 'WHEN (QUANDO)',
          content: `Start: ${projectData.data.startDate}\nEnd: ${projectData.data.endDate}`
        },
        { title: 'WHERE (ONDE)', content: projectData.data.where },
        { title: 'WHO (QUEM)', content: projectData.data.who.join(', ') },
        { title: 'HOW (COMO)', content: projectData.data.how },
        { title: 'HOW MUCH (QUANTO)', content: `$${projectData.data.howMuch.toFixed(2)}` }
      ];

      sections.forEach((section, index) => {
        doc.fontSize(12).font('Helvetica-Bold').text(section.title);
        doc.fontSize(10).font('Helvetica').text(section.content);
        if (index < sections.length - 1) doc.moveDown();
      });

      doc.moveDown();
      doc.fontSize(8).text(`Generated: ${new Date().toISOString()} | Document Version: 1`, { align: 'center' });

      doc.end();
    });
  }

  /**
   * Generate DOCX document from 5W2H project data
   */
  static async generateDOCX(projectData: ProjectData): Promise<Buffer> {
    const doc = new Document({
      sections: [{
        children: [
          new Paragraph({
            text: 'PROJECT SCOPE DOCUMENT',
            heading: HeadingLevel.HEADING_1,
            alignment: 'center'
          }),
          new Paragraph({
            text: `Generated: ${new Date().toISOString()}`,
            alignment: 'center'
          }),
          new Paragraph({ text: '' }),
          new Paragraph({
            text: 'Project Information',
            heading: HeadingLevel.HEADING_2
          }),
          new Paragraph({
            text: `Project ID: ${projectData.id}`,
            spacing: { line: 240 }
          }),
          new Paragraph({
            text: `Date: ${projectData.created_at}`,
            spacing: { line: 240 }
          }),
          new Paragraph({ text: '' }),
          new Paragraph({
            text: 'WHAT (O QUÊ)',
            heading: HeadingLevel.HEADING_2
          }),
          new Paragraph({
            text: projectData.data.what,
            spacing: { line: 240 }
          }),
          new Paragraph({
            text: 'WHY (POR QUÊ)',
            heading: HeadingLevel.HEADING_2
          }),
          new Paragraph({
            text: projectData.data.why,
            spacing: { line: 240 }
          }),
          new Paragraph({
            text: 'WHEN (QUANDO)',
            heading: HeadingLevel.HEADING_2
          }),
          new Paragraph({
            text: `Start: ${projectData.data.startDate}`,
            spacing: { line: 240 }
          }),
          new Paragraph({
            text: `End: ${projectData.data.endDate}`,
            spacing: { line: 240 }
          }),
          new Paragraph({
            text: 'WHERE (ONDE)',
            heading: HeadingLevel.HEADING_2
          }),
          new Paragraph({
            text: projectData.data.where,
            spacing: { line: 240 }
          }),
          new Paragraph({
            text: 'WHO (QUEM)',
            heading: HeadingLevel.HEADING_2
          }),
          new Paragraph({
            text: projectData.data.who.join(', '),
            spacing: { line: 240 }
          }),
          new Paragraph({
            text: 'HOW (COMO)',
            heading: HeadingLevel.HEADING_2
          }),
          new Paragraph({
            text: projectData.data.how,
            spacing: { line: 240 }
          }),
          new Paragraph({
            text: 'HOW MUCH (QUANTO)',
            heading: HeadingLevel.HEADING_2
          }),
          new Paragraph({
            text: `$${projectData.data.howMuch.toFixed(2)}`,
            spacing: { line: 240 }
          })
        ]
      }]
    });

    const buffer = await Packer.toBuffer(doc);
    return buffer;
  }

  /**
   * Save document to Supabase Storage
   */
  static async saveDocumentToStorage(
    projectId: string,
    format: 'pdf' | 'docx',
    buffer: Buffer,
    userId: string
  ): Promise<{ filePath: string; url: string }> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `scope-${projectId}-${timestamp}.${format}`;
    const filePath = `documents/${projectId}/${fileName}`;

    const { error } = await supabase.storage
      .from('project-documents')
      .upload(filePath, buffer, {
        contentType: format === 'pdf' ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        upsert: false
      });

    if (error) throw new Error(`Storage upload failed: ${error.message}`);

    const { data } = supabase.storage.from('project-documents').getPublicUrl(filePath);

    return {
      filePath,
      url: data.publicUrl
    };
  }

  /**
   * Create document record in database
   */
  static async createDocumentRecord(
    projectId: string,
    userId: string,
    format: 'pdf' | 'docx',
    filePath: string,
    fileSize: number
  ): Promise<any> {
    const { data, error } = await supabase
      .from('documents')
      .insert([
        {
          project_id: projectId,
          user_id: userId,
          format,
          file_path: filePath,
          file_size: fileSize
        }
      ])
      .select()
      .single();

    if (error) throw new Error(`Database insert failed: ${error.message}`);
    return data;
  }
}
