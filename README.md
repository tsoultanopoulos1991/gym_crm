# Gym CRM System

Ένα ολοκληρωμένο σύστημα διαχείρισης γυμναστηρίου με NestJS, PostgreSQL, TypeORM και Swagger.

## Χαρακτηριστικά

- **Members Management**: Διαχείριση μελών με πλήρη στοιχεία
- **Packages Management**: Διαχείριση πακέτων συνδρομών
- **Subscriptions**: Σύνδεση μελών με πακέτα μέσω συνδρομών
- **Entrance Logs**: Καταγραφή εισόδων μελών στο γυμναστήριο
- **Swagger Documentation**: Πλήρη τεκμηρίωση API

## Τεχνολογίες

- **NestJS**: Backend framework
- **PostgreSQL**: Database
- **TypeORM**: ORM για database operations
- **Swagger**: API documentation
- **class-validator**: Validation
- **class-transformer**: Data transformation

## Database Schema

### Members
Πίνακας μελών με στοιχεία επικοινωνίας, κατάσταση συνδρομής, και φωτογραφία.

### Packages
Πίνακας πακέτων με κατηγορίες (subscription, hourly, kids), διάρκεια και τιμή.

### Subscriptions
Πίνακας που συνδέει Members με Packages, καταγράφοντας ημερομηνίες έναρξης/λήξης και πληρωμές.

### Entrance Logs
Καταγραφή εισόδων μελών με validation status και τύπο εισόδου (QR scan ή manual).

## Εγκατάσταση

### Προαπαιτούμενα

- Node.js (v18 ή νεότερη)
- PostgreSQL (v12 ή νεότερη)
- npm ή yarn

### Βήματα

1. **Clone το repository**
```bash
git clone <your-repo-url>
cd GYM_CRM
```

2. **Εγκατάσταση dependencies**
```bash
npm install
```

3. **Ρύθμιση PostgreSQL Database**

Δημιούργησε μια νέα database:
```bash
psql -U postgres
CREATE DATABASE gym_crm;
\q
```

4. **Ρύθμιση Environment Variables**

Αντίγραψε το `.env.example` σε `.env` και ενημέρωσε τις τιμές:
```bash
cp .env.example .env
```

Επεξεργάσου το `.env`:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password_here
DB_DATABASE=gym_crm

PORT=3000
NODE_ENV=development
```

5. **Εκκίνηση της εφαρμογής**

Development mode (με auto-reload):
```bash
npm run start:dev
```

Production build:
```bash
npm run build
npm run start:prod
```

## API Endpoints

Μετά την εκκίνηση της εφαρμογής, η Swagger documentation είναι διαθέσιμη στο:
```
http://localhost:3000/api
```

### Members
- `GET /members` - Λίστα όλων των μελών
- `GET /members/:id` - Λήψη μέλους με ID
- `GET /members/phone/:phone` - Αναζήτηση μέλους με τηλέφωνο
- `GET /members/expiring-soon?days=7` - Μέλη με συνδρομή που λήγει σύντομα
- `POST /members` - Δημιουργία νέου μέλους
- `PATCH /members/:id` - Ενημέρωση μέλους
- `DELETE /members/:id` - Διαγραφή μέλους

### Packages
- `GET /packages` - Λίστα όλων των πακέτων
- `GET /packages/:id` - Λήψη πακέτου με ID
- `GET /packages/category/:category` - Πακέτα ανά κατηγορία
- `POST /packages` - Δημιουργία νέου πακέτου
- `PATCH /packages/:id` - Ενημέρωση πακέτου
- `DELETE /packages/:id` - Διαγραφή πακέτου

### Subscriptions
- `GET /subscriptions` - Λίστα όλων των συνδρομών
- `GET /subscriptions/:id` - Λήψη συνδρομής με ID
- `GET /subscriptions/member/:memberId` - Όλες οι συνδρομές μέλους
- `GET /subscriptions/member/:memberId/active` - Ενεργές συνδρομές μέλους
- `POST /subscriptions` - Δημιουργία νέας συνδρομής
- `DELETE /subscriptions/:id` - Διαγραφή συνδρομής

### Entrance Logs
- `GET /entrance-logs?limit=100` - Λίστα καταγραφών εισόδων
- `GET /entrance-logs/:id` - Λήψη καταγραφής με ID
- `GET /entrance-logs/today` - Σημερινές είσοδοι
- `GET /entrance-logs/member/:memberId?limit=50` - Είσοδοι μέλους
- `POST /entrance-logs` - Καταγραφή νέας εισόδου

## Παραδείγματα Χρήσης

### Δημιουργία νέου μέλους
```bash
curl -X POST http://localhost:3000/members \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Γιώργος Παπαδόπουλος",
    "phone": "6912345678",
    "email": "giorgos@example.com",
    "expiry": "2026-06-30",
    "package": "Monthly Premium",
    "status": "active"
  }'
```

### Δημιουργία πακέτου
```bash
curl -X POST http://localhost:3000/packages \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Monthly Premium",
    "category": "subscription",
    "duration": "1 month",
    "price": 50.00
  }'
```

### Δημιουργία συνδρομής
```bash
curl -X POST http://localhost:3000/subscriptions \
  -H "Content-Type: application/json" \
  -d '{
    "member_id": 1,
    "package_id": 1,
    "start_date": "2026-01-01T00:00:00Z",
    "end_date": "2026-02-01T00:00:00Z",
    "amount_paid": 50.00,
    "status": "active"
  }'
```

## Development

### Build
```bash
npm run build
```

### Linting
```bash
npm run lint
```

### Format code
```bash
npm run format
```

## Database Migrations

Αν θες να χρησιμοποιήσεις migrations αντί για auto-sync:

1. Στο `.env` βάλε `synchronize: false`
2. Δημιούργησε migration:
```bash
npm run migration:generate -- src/migrations/InitialSchema
```

3. Τρέξε migrations:
```bash
npm run migration:run
```

## Troubleshooting

### Πρόβλημα σύνδεσης με database
- Βεβαιώσου ότι η PostgreSQL τρέχει
- Έλεγξε τα credentials στο `.env`
- Βεβαιώσου ότι η database υπάρχει

### Port already in use
Άλλαξε το PORT στο `.env` αρχείο σε κάτι άλλο πχ 3001.

## License

MIT
