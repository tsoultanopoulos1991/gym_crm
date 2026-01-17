# Δομή Project (Project Structure)

## Επισκόπηση
Αυτό το project είναι ένα REST API για διαχείριση γυμναστηρίου με NestJS, PostgreSQL, TypeORM και Swagger.

## Δομή Αρχείων

```
GYM_CRM/
├── src/
│   ├── config/
│   │   └── database.config.ts         # Database configuration για TypeORM
│   ├── controllers/
│   │   ├── entrance-logs.controller.ts # REST endpoints για entrance logs
│   │   ├── members.controller.ts       # REST endpoints για members
│   │   ├── packages.controller.ts      # REST endpoints για packages
│   │   └── subscriptions.controller.ts # REST endpoints για subscriptions
│   ├── dto/
│   │   ├── create-entrance-log.dto.ts  # Validation schema για entrance logs
│   │   ├── create-member.dto.ts        # Validation schema για members
│   │   ├── create-package.dto.ts       # Validation schema για packages
│   │   ├── create-subscription.dto.ts  # Validation schema για subscriptions
│   │   ├── update-member.dto.ts        # Update schema για members
│   │   └── update-package.dto.ts       # Update schema για packages
│   ├── entities/
│   │   ├── entrance-log.entity.ts      # Database entity για entrance logs
│   │   ├── member.entity.ts            # Database entity για members
│   │   ├── package.entity.ts           # Database entity για packages
│   │   └── subscription.entity.ts      # Database entity για subscriptions
│   ├── modules/
│   │   ├── entrance-logs.module.ts     # NestJS module για entrance logs
│   │   ├── members.module.ts           # NestJS module για members
│   │   ├── packages.module.ts          # NestJS module για packages
│   │   └── subscriptions.module.ts     # NestJS module για subscriptions
│   ├── services/
│   │   ├── entrance-logs.service.ts    # Business logic για entrance logs
│   │   ├── members.service.ts          # Business logic για members
│   │   ├── packages.service.ts         # Business logic για packages
│   │   └── subscriptions.service.ts    # Business logic για subscriptions
│   ├── app.module.ts                   # Κεντρικό module της εφαρμογής
│   └── main.ts                         # Entry point της εφαρμογής
├── .env                                # Environment variables (local)
├── .env.example                        # Environment variables template
├── .eslintrc.js                        # ESLint configuration
├── .gitignore                          # Git ignore rules
├── .prettierrc                         # Prettier code formatting
├── docker-compose.yml                  # Docker configuration για PostgreSQL
├── nest-cli.json                       # NestJS CLI configuration
├── package.json                        # NPM dependencies και scripts
├── tsconfig.json                       # TypeScript configuration
├── setup.sh                            # Automated setup script
├── README.md                           # Main documentation
├── QUICK_START.md                      # Quick start guide
├── API_EXAMPLES.md                     # API usage examples
└── PROJECT_STRUCTURE.md                # This file
```

## Layers Architecture

### 1. Controllers Layer (`src/controllers/`)
- Διαχειρίζονται HTTP requests/responses
- Validation των inputs με DTOs
- Swagger documentation
- Καλούν τα services για business logic

**Παράδειγμα**: `members.controller.ts`
```typescript
@Controller('members')
export class MembersController {
  @Get()
  findAll(): Promise<Member[]> { ... }

  @Post()
  create(@Body() dto: CreateMemberDto): Promise<Member> { ... }
}
```

### 2. Services Layer (`src/services/`)
- Business logic
- Database operations μέσω TypeORM repositories
- Data validation και processing
- Δεν γνωρίζουν τίποτα για HTTP

**Παράδειγμα**: `members.service.ts`
```typescript
@Injectable()
export class MembersService {
  constructor(
    @InjectRepository(Member)
    private membersRepository: Repository<Member>,
  ) {}

  async findAll(): Promise<Member[]> { ... }
}
```

### 3. Entities Layer (`src/entities/`)
- TypeORM entities (database models)
- Mapping με database tables
- Relations μεταξύ entities
- Swagger documentation για responses

**Παράδειγμα**: `member.entity.ts`
```typescript
@Entity('members')
export class Member {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => Subscription, sub => sub.member)
  subscriptions: Subscription[];
}
```

### 4. DTOs Layer (`src/dto/`)
- Data Transfer Objects
- Input validation με class-validator
- Type safety
- Swagger documentation για requests

**Παράδειγμα**: `create-member.dto.ts`
```typescript
export class CreateMemberDto {
  @IsString()
  name: string;

  @IsEmail()
  @IsOptional()
  email?: string;
}
```

### 5. Modules Layer (`src/modules/`)
- NestJS modules για organization
- Dependency injection configuration
- Import/Export services

**Παράδειγμα**: `members.module.ts`
```typescript
@Module({
  imports: [TypeOrmModule.forFeature([Member])],
  controllers: [MembersController],
  providers: [MembersService],
  exports: [MembersService],
})
export class MembersModule {}
```

## Database Schema

### Members Table
```sql
members (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  status TEXT NOT NULL,
  expiry TEXT NOT NULL,
  package TEXT NOT NULL,
  photo_url TEXT,
  card_lost BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
)
```

### Packages Table
```sql
packages (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  duration TEXT NOT NULL,
  price NUMERIC NOT NULL,
  active INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
)
```

### Subscriptions Table
```sql
subscriptions (
  id BIGSERIAL PRIMARY KEY,
  member_id BIGINT NOT NULL REFERENCES members(id),
  package_id BIGINT NOT NULL REFERENCES packages(id),
  start_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL,
  amount_paid NUMERIC NOT NULL,
  payment_date TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
)
```

### Entrance Logs Table
```sql
entrance_logs (
  id BIGSERIAL PRIMARY KEY,
  member_id BIGINT NOT NULL REFERENCES members(id),
  member_name TEXT NOT NULL,
  member_phone TEXT NOT NULL,
  member_status TEXT NOT NULL,
  validation_status TEXT NOT NULL,
  validation_message TEXT NOT NULL,
  entrance_type TEXT NOT NULL,
  timestamp TIMESTAMPTZ DEFAULT now(),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
)
```

## Relations

```
Member (1) ─────< (N) Subscription (N) >───── (1) Package
   │
   │
   └──────< (N) EntranceLog
```

- **Member → Subscription**: Ένα μέλος μπορεί να έχει πολλές συνδρομές (ιστορικό)
- **Package → Subscription**: Ένα πακέτο μπορεί να έχει πολλές συνδρομές (από διαφορετικά μέλη)
- **Member → EntranceLog**: Ένα μέλος μπορεί να έχει πολλές καταγραφές εισόδων

## API Endpoints

### Members
- `GET /members` - Όλα τα μέλη
- `GET /members/:id` - Μέλος με ID
- `GET /members/phone/:phone` - Μέλος με τηλέφωνο
- `GET /members/expiring-soon?days=7` - Μέλη που λήγουν
- `POST /members` - Νέο μέλος
- `PATCH /members/:id` - Ενημέρωση μέλους
- `DELETE /members/:id` - Διαγραφή μέλους

### Packages
- `GET /packages` - Όλα τα πακέτα
- `GET /packages/:id` - Πακέτο με ID
- `GET /packages/category/:category` - Πακέτα ανά κατηγορία
- `POST /packages` - Νέο πακέτο
- `PATCH /packages/:id` - Ενημέρωση πακέτου
- `DELETE /packages/:id` - Διαγραφή πακέτου

### Subscriptions
- `GET /subscriptions` - Όλες οι συνδρομές
- `GET /subscriptions/:id` - Συνδρομή με ID
- `GET /subscriptions/member/:memberId` - Συνδρομές μέλους
- `GET /subscriptions/member/:memberId/active` - Ενεργές συνδρομές
- `POST /subscriptions` - Νέα συνδρομή
- `DELETE /subscriptions/:id` - Διαγραφή συνδρομής

### Entrance Logs
- `GET /entrance-logs?limit=100` - Καταγραφές εισόδων
- `GET /entrance-logs/:id` - Καταγραφή με ID
- `GET /entrance-logs/today` - Σημερινές είσοδοι
- `GET /entrance-logs/member/:memberId?limit=50` - Είσοδοι μέλους
- `POST /entrance-logs` - Νέα καταγραφή

## Environment Variables

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=gym_crm

# Application
PORT=3000
NODE_ENV=development

# JWT (optional)
JWT_SECRET=your-secret-key
JWT_EXPIRATION=1d
```

## NPM Scripts

```bash
npm run start:dev      # Development με auto-reload
npm run start:prod     # Production mode
npm run build          # Build το project
npm run lint           # Run ESLint
npm run format         # Format code με Prettier
```

## Τεχνολογίες & Libraries

### Core
- **NestJS** (v10): Backend framework
- **TypeScript** (v5): Programming language
- **Node.js** (v18+): Runtime

### Database
- **PostgreSQL** (v15): Database
- **TypeORM** (v0.3): ORM
- **pg**: PostgreSQL driver

### Validation & Transformation
- **class-validator**: Input validation
- **class-transformer**: Data transformation

### Documentation
- **@nestjs/swagger**: OpenAPI/Swagger documentation

### Development Tools
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **ts-node**: TypeScript execution

## Best Practices

### 1. Naming Conventions
- **Files**: kebab-case (`members.controller.ts`)
- **Classes**: PascalCase (`MembersController`)
- **Variables/Functions**: camelCase (`findAll()`)
- **Constants**: UPPER_SNAKE_CASE (`DB_HOST`)

### 2. Code Organization
- Ένα entity ανά file
- Ένας controller ανά resource
- Ένα service ανά resource
- DTOs ξεχωριστά για create/update

### 3. Error Handling
- Χρήση NestJS built-in exceptions
- Validation με DTOs
- Proper HTTP status codes

### 4. Database
- Relations με TypeORM decorators
- Indexes για performance
- Migrations για production

## Επέκταση του Project

### Προσθήκη νέου Resource

1. **Entity**: `src/entities/new-resource.entity.ts`
2. **DTOs**: `src/dto/create-new-resource.dto.ts`
3. **Service**: `src/services/new-resource.service.ts`
4. **Controller**: `src/controllers/new-resource.controller.ts`
5. **Module**: `src/modules/new-resource.module.ts`
6. **Import**: Πρόσθεσε στο `app.module.ts`

### Προσθήκη Authentication

1. Install: `npm install @nestjs/jwt @nestjs/passport passport passport-jwt`
2. Δημιούργησε auth module
3. Χρήση JWT guards
4. Προστασία endpoints

### Προσθήκη File Upload

1. Install: `npm install @nestjs/platform-express multer`
2. Δημιούργησε upload service
3. Χρήση FileInterceptor
4. Storage configuration

## Troubleshooting

### Database Connection Issues
1. Έλεγξε PostgreSQL status: `docker-compose ps`
2. Έλεγξε .env credentials
3. Δοκίμασε: `psql -U postgres -d gym_crm`

### Port Already in Use
1. Άλλαξε PORT στο .env
2. Ή σκότωσε την process: `lsof -ti:3000 | xargs kill`

### Build Errors
1. Clean install: `rm -rf node_modules && npm install`
2. Clean build: `rm -rf dist && npm run build`

## Χρήσιμα Links

- [NestJS Documentation](https://docs.nestjs.com)
- [TypeORM Documentation](https://typeorm.io)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Swagger/OpenAPI](https://swagger.io/specification/)
