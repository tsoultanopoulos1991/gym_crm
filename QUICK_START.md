# Γρήγορη Εκκίνηση (Quick Start)

## Απλή Μέθοδος με Docker

### 1. Εκκίνηση PostgreSQL με Docker
```bash
docker-compose up -d
```

Αυτό θα ξεκινήσει ένα PostgreSQL instance με:
- Host: localhost
- Port: 5432
- Username: postgres
- Password: postgres
- Database: gym_crm

### 2. Εγκατάσταση dependencies
```bash
npm install
```

### 3. Αντιγραφή .env αρχείου
```bash
cp .env.example .env
```

Το `.env` είναι ήδη ρυθμισμένο για τη χρήση με Docker PostgreSQL.

### 4. Εκκίνηση της εφαρμογής
```bash
npm run start:dev
```

### 5. Άνοιξε το Swagger UI
Πήγαινε στο: http://localhost:3000/api

---

## Εναλλακτική Μέθοδος (Χωρίς Docker)

### 1. Εγκατάσταση PostgreSQL
Εγκατέστησε PostgreSQL από το https://www.postgresql.org/download/

### 2. Δημιουργία Database
```bash
psql -U postgres
CREATE DATABASE gym_crm;
\q
```

### 3. Εγκατάσταση dependencies
```bash
npm install
```

### 4. Ρύθμιση .env
```bash
cp .env.example .env
```

Άλλαξε το `.env` με τα δικά σου credentials:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=gym_crm
```

### 5. Εκκίνηση της εφαρμογής
```bash
npm run start:dev
```

---

## Αυτόματο Setup Script

Εναλλακτικά, μπορείς να τρέξεις το setup script:

```bash
chmod +x setup.sh
./setup.sh
```

---

## Πρώτα Test Calls

### Δημιουργία πακέτου
```bash
curl -X POST http://localhost:3000/packages \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Μηνιαία Συνδρομή",
    "category": "subscription",
    "duration": "1 month",
    "price": 50.00
  }'
```

### Δημιουργία μέλους
```bash
curl -X POST http://localhost:3000/members \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Νίκος Παπαδόπουλος",
    "phone": "6912345678",
    "email": "nikos@example.com",
    "expiry": "2026-06-30",
    "package": "Μηνιαία Συνδρομή",
    "status": "active"
  }'
```

### Λήψη όλων των μελών
```bash
curl http://localhost:3000/members
```

---

## Χρήσιμες Εντολές

```bash
# Development mode με auto-reload
npm run start:dev

# Production build
npm run build
npm run start:prod

# Σταμάτημα PostgreSQL (Docker)
docker-compose down

# Σταμάτημα και διαγραφή data (Docker)
docker-compose down -v

# Προβολή logs (Docker)
docker-compose logs -f postgres
```

---

## Troubleshooting

### Πρόβλημα: "Connection refused"
- Βεβαιώσου ότι η PostgreSQL τρέχει
- Έλεγξε ότι το port 5432 είναι ελεύθερο
- Δοκίμασε: `docker-compose ps` για να δεις αν το container τρέχει

### Πρόβλημα: "Port 3000 already in use"
Άλλαξε το PORT στο `.env`:
```env
PORT=3001
```

### Πρόβλημα: Database authentication
Βεβαιώσου ότι τα credentials στο `.env` ταιριάζουν με αυτά της PostgreSQL.
