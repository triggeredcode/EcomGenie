import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request, Response } from 'express';
import {
  CopilotRuntime,
  GroqAdapter,
  copilotRuntimeNodeHttpEndpoint,
} from '@copilotkit/runtime';
import Groq from 'groq-sdk';

@Injectable()
export class CopilotService {
  private readonly logger = new Logger(CopilotService.name);
  private readonly serviceAdapter: GroqAdapter;

  constructor(private readonly config: ConfigService) {
    const groq = new Groq({
      apiKey: this.config.get<string>('GROQ_API_KEY'),
    });
    this.serviceAdapter = new GroqAdapter({
      groq,
      model: this.config.get<string>('GROQ_MODEL'),
    });
  }

  async handleRequest(req: Request, res: Response) {
    try {
      const runtime = new CopilotRuntime();
      const handler = copilotRuntimeNodeHttpEndpoint({
        endpoint: '/copilotkit',
        runtime,
        serviceAdapter: this.serviceAdapter,
      });
      return handler(req, res);
    } catch (err) {
      this.logger.error('CopilotKit handler error', err);
      res.status(500).send('Internal Server Error');
    }
  }
}
