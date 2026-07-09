import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { PdfService } from './pdf.service';

@Controller('pdf')
export class PdfController {
  constructor(private readonly pdfService: PdfService) {}

  @Post('convert')
  @UseInterceptors(FileInterceptor('file'))
  async convertPdf(@UploadedFile() file: Express.Multer.File) {
    const markdown = await this.pdfService.convertToMarkdown(file.buffer);
    return { markdown };
  }
}
