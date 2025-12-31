import { NestFactory } from '@nestjs/core';
import 'dotenv/config';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    console.log('🔄 Iniciando aplicación NestJS...');
    const app = await NestFactory.create(AppModule, { logger: ['error', 'warn', 'log', 'debug'] });
    const port = process.env.PORT ?? 3000;
    
    await app.listen(port);
    console.log(`✅ Servidor corriendo en http://localhost:${port}`);
  } catch (error) {
    console.error('❌ Error al iniciar:', error);
    process.exit(1);
  }
}

bootstrap().catch((err) => {
  console.error('❌ Error en bootstrap:', err);
  process.exit(1);
});
