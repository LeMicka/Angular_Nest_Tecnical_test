import {
  Body,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('candidates')
export class CandidatesController {
  @Post()
  @UseInterceptors(FileInterceptor('file'))
  uploadCandidate(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: any,
  ) {
    console.log(body);
    return 'Received';
  }
}
