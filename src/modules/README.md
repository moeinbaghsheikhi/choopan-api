# Modules Directory

This directory contains all feature modules of the application.

## Module Structure

Each module should follow this structure:

```
modules/
  └── example/
      ├── dto/
      │   ├── create-example.dto.ts
      │   └── update-example.dto.ts
      ├── entities/
      │   └── example.entity.ts
      ├── example.controller.ts
      ├── example.service.ts
      ├── example.module.ts
      └── example.controller.spec.ts
```

## Best Practices

- Each module should be self-contained
- Use DTOs for data validation
- Keep business logic in services
- Controllers should only handle HTTP requests/responses
- Use entities for database models

