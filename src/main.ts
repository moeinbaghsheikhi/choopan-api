import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { TransformResponseInterceptor } from './common/interceptors/transform-response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Set global API prefix
  app.setGlobalPrefix('api/v1');
  
  // Enable validation globally
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Enable response transformation globally
  app.useGlobalInterceptors(new TransformResponseInterceptor());

  // Swagger Configuration for Website API
  const websiteConfig = new DocumentBuilder()
    .setTitle('Choopan API - Website')
    .setDescription('API documentation for Choopan website')
    .setVersion('1.0')
    .addTag('artists', 'Artists endpoints for website')
    .addTag('albums', 'Albums endpoints for website')
    .addTag('auth', 'Authentication endpoints')
    .addTag('users', 'User endpoints')
    .addTag('blog', 'Blog endpoints for website')
    .addTag('orders', 'Order endpoints for website')
    .build();

  const websiteDocument = SwaggerModule.createDocument(app, websiteConfig, {
    include: [AppModule],
    deepScanRoutes: true,
    operationIdFactory: (controllerKey: string, methodKey: string) => methodKey,
  });

  // فیلتر کردن route های admin از website documentation (به جز روت‌های احراز هویت)
  if (websiteDocument.paths) {
    Object.keys(websiteDocument.paths).forEach((path) => {
      // حذف روت‌های admin اما نگه داشتن روت‌های auth
      // path می‌تواند به صورت /api/v1/admin/... یا /api/v1/auth/... باشد
      const isAdminRoute = path.includes('/admin');
      const isAuthRoute = path.includes('/auth');
      
      if (isAdminRoute && !isAuthRoute) {
        delete websiteDocument.paths[path];
      }
    });
  }

  SwaggerModule.setup('api/v1/docs', app, websiteDocument, {
    customSiteTitle: 'Choopan API - Website Documentation',
    customCss: '.swagger-ui .topbar { display: none }',
  });

  // Swagger Configuration for Admin API
  const adminConfig = new DocumentBuilder()
    .setTitle('Choopan API - Admin')
    .setDescription('API documentation for Choopan admin panel')
    .setVersion('1.0')
    .addTag('admin-artists', 'Admin artists management endpoints')
    .addTag('admin-albums', 'Admin albums management endpoints')
    .addTag('admin-users', 'Admin users management endpoints')
    .addTag('admin-blog', 'Admin blog management endpoints')
    .addTag('admin-orders', 'Admin orders management endpoints')
    .addTag('auth', 'Authentication endpoints')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .build();

  const adminDocument = SwaggerModule.createDocument(app, adminConfig, {
    include: [AppModule],
    deepScanRoutes: true,
    operationIdFactory: (controllerKey: string, methodKey: string) => methodKey,
  });

  // فیلتر کردن route های غیر admin از admin documentation (به جز روت‌های احراز هویت)
  if (adminDocument.paths) {
    Object.keys(adminDocument.paths).forEach((path) => {
      // نگه داشتن روت‌های admin و auth، حذف بقیه
      // path می‌تواند به صورت /api/v1/admin/... یا /api/v1/auth/... باشد
      const isAdminRoute = path.includes('/admin');
      const isAuthRoute = path.includes('/auth');
      
      if (!isAdminRoute && !isAuthRoute) {
        delete adminDocument.paths[path];
      }
    });
  }

  SwaggerModule.setup('api/v1/admin/docs', app, adminDocument, {
    customSiteTitle: 'Choopan API - Admin Documentation',
    customCss: '.swagger-ui .topbar { display: none }',
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
