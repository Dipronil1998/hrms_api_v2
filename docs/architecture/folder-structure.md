# HRMS Optimized Folder Structure

```
hrms_api_v2/
├── .husky/
├── .vscode/
├── app/
│   ├── application/
│   │   └── dtos/
        └── interfaces/
        └── services/
        └── use-cases/
│   ├── config/
│   │   ├── config.js
│   │   ├── database.config.js
│   │   └── sequelize.js
│   ├── db/
│   │   ├── functions/
│   │   ├── migrations/
│   │   ├── procedures/
│   │   ├── repositories/
│   │   ├── seeders/
│   │   ├── triggers/
│   │   ├── types/
│   │   ├── views/
│   │   └── init-models.js
│   ├── domain/
│   │   └── entities/
│   │   └── services/
│   │   └── value-objects/
│   ├── infrastructure/
│   │   ├── database/
│   │   ├── services/
│   │   ├── repositories/
│   │   └── logging/
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   ├── error-handler.middleware.js
│   │   ├── request-context.middleware.js
│   │   └── validation.middleware.js
│   ├── modules/
│   │   ├── agent/
│   │   ├── asset/
│   │   ├── attendance/
│   │   ├── auth/
│   │   ├── common/
│   │   ├── compliance/
│   │   ├── employee/
│   │   ├── learning/
│   │   ├── notification/
│   │   ├── payroll/
│   │   ├── performance/
│   │   ├── recruitment/
│   │   ├── reporting/
│   │   └── tenant/
│   ├── shared/
│   │   ├── constants/
│   │   ├── handlers/
│   │   ├── helpers/
│   │   └── utils/
│   └── routes.js
├── bin/
│   ├── worker.js
│   └── www
├── docs/
│   ├── api/
│   ├── architecture/
│   └── development-guides/
├── logs/
├── node_modules/
├── public/
├── scripts/
├── swagger/
│   ├── swagger.js
│   └── swagger-output.json
├── tests/
├── .env
├── .env.example
├── .eslintrc.js
├── .gitignore
├── .prettierrc.js
├── .sequelizerc
├── docker-compose.yml
├── Dockerfile
├── jest.config.js
├── package.json
├── package-lock.json
└── README.md
```
