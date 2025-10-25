/* eslint-disable @typescript-eslint/no-unnecessary-type-assertion */
import { BadRequestException, Injectable } from '@nestjs/common';
import * as XLSX from 'xlsx';

@Injectable()
export class CandidatesService {
  processCandidate(file: Express.Multer.File, body: any) {
    const workbook = XLSX.read(file.buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as any[][];
    console.log(rows);

    if (rows.length > 2 || rows.length === 0) {
      throw new BadRequestException(
        'The excel file must have only one line of data.',
      );
    } else if (rows[0].length !== 3) {
      throw new BadRequestException('The excel file must have only 3 columns.');
    }

    const dataRow = (rows.length === 2 ? rows[1] : rows[0])?.map((h: unknown) =>
      String(h).trim().toLowerCase(),
    );

    if (!['junior', 'senior'].includes(dataRow[0])) {
      throw new BadRequestException('Seniority must be junior or senior');
    }
    if (isNaN(Number(dataRow[1])) || dataRow[1] === '') {
      throw new BadRequestException('Years of experience must be a number');
    }
    if (!['true', 'false'].includes(dataRow[2])) {
      throw new BadRequestException('Availability must be a boolean');
    }

    const result = {
      name: body.name?.trim(),
      surname: body.surname?.trim(),
      seniority: dataRow[0],
      years: Number(dataRow[1]),
      availability: dataRow[2] === 'true' ? true : false,
    };

    return result;
  }
}
