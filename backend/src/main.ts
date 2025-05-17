import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  app.enableCors({
    origin: config.get<string>('FRONTEND_URL'),
  });

  const port = config.get<number>('PORT') || 5000;
  await app.listen(port);
  console.log(`EcomGenie backend running on port ${port}`);
}
bootstrap();
