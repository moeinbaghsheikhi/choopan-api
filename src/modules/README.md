# Modules Directory

This directory contains all feature modules of the application.

## Module Structure

Each module should follow this structure:

```
modules/
  └── example/
      ├── controllers/
      │   ├── example.controller.ts          # Public endpoints
      │   └── admin.example.controller.ts     # Admin endpoints
      ├── services/
      │   ├── example.service.ts
      │   └── index.ts
      ├── dto/
      │   ├── create-example.dto.ts
      │   └── update-example.dto.ts
      ├── entities/
      │   └── example.entity.ts
      └── example.module.ts
```

## Best Practices

- Each module should be self-contained
- Use DTOs for data validation
- Keep business logic in services
- Controllers should only handle HTTP requests/responses
- Use entities for database models
- Separate public and admin controllers
- Admin routes should have `/admin` prefix

