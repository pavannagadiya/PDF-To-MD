import { Injectable } from '@nestjs/common';
import pdf2md from '@opendocsg/pdf2md';

@Injectable()
export class PdfService {
  async convertToMarkdown(buffer: Buffer): Promise<string> {
    const markdown = await pdf2md(buffer);
    return markdown;
  }
}
