import { All, Controller, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { CopilotService } from './copilot.service';

@Controller('api/copilotkit')
export class CopilotController {
  constructor(private readonly copilotService: CopilotService) {}

  @All()
  async handleCopilot(@Req() req: Request, @Res() res: Response) {
    return this.copilotService.handleRequest(req, res);
  }
}
