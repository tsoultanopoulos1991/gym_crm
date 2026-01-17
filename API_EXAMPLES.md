# API Examples - Παραδείγματα Χρήσης

## Members API

### Δημιουργία νέου μέλους
```bash
curl -X POST http://localhost:3000/members \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Γιώργος Παπαδόπουλος",
    "phone": "6912345678",
    "email": "giorgos@example.com",
    "expiry": "2026-12-31",
    "package": "Premium Monthly",
    "status": "active",
    "card_lost": false
  }'
```

### Λήψη όλων των μελών
```bash
curl http://localhost:3000/members
```

### Λήψη μέλους με ID
```bash
curl http://localhost:3000/members/1
```

### Αναζήτηση μέλους με τηλέφωνο
```bash
curl http://localhost:3000/members/phone/6912345678
```

### Μέλη που λήγουν σύντομα (επόμενες 7 ημέρες)
```bash
curl http://localhost:3000/members/expiring-soon?days=7
```

### Ενημέρωση μέλους
```bash
curl -X PATCH http://localhost:3000/members/1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "expiring_soon",
    "phone": "6987654321"
  }'
```

### Διαγραφή μέλους
```bash
curl -X DELETE http://localhost:3000/members/1
```

---

## Packages API

### Δημιουργία πακέτου συνδρομής
```bash
curl -X POST http://localhost:3000/packages \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Premium Monthly",
    "category": "subscription",
    "duration": "1 month",
    "price": 50.00
  }'
```

### Δημιουργία ωριαίου πακέτου
```bash
curl -X POST http://localhost:3000/packages \
  -H "Content-Type: application/json" \
  -d '{
    "name": "10 Hours Package",
    "category": "hourly",
    "duration": "10 hours",
    "price": 80.00
  }'
```

### Δημιουργία πακέτου για παιδιά
```bash
curl -X POST http://localhost:3000/packages \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Kids Monthly",
    "category": "kids",
    "duration": "1 month",
    "price": 30.00
  }'
```

### Λήψη όλων των πακέτων
```bash
curl http://localhost:3000/packages
```

### Λήψη πακέτου με ID
```bash
curl http://localhost:3000/packages/1
```

### Πακέτα ανά κατηγορία
```bash
curl http://localhost:3000/packages/category/subscription
```

### Ενημέρωση πακέτου
```bash
curl -X PATCH http://localhost:3000/packages/1 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 55.00
  }'
```

### Διαγραφή πακέτου
```bash
curl -X DELETE http://localhost:3000/packages/1
```

---

## Subscriptions API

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
    "payment_date": "2026-01-01T10:30:00Z",
    "status": "active",
    "notes": "Πληρωμή με κάρτα"
  }'
```

### Λήψη όλων των συνδρομών
```bash
curl http://localhost:3000/subscriptions
```

### Λήψη συνδρομής με ID
```bash
curl http://localhost:3000/subscriptions/1
```

### Όλες οι συνδρομές ενός μέλους
```bash
curl http://localhost:3000/subscriptions/member/1
```

### Ενεργές συνδρομές ενός μέλους
```bash
curl http://localhost:3000/subscriptions/member/1/active
```

### Διαγραφή συνδρομής
```bash
curl -X DELETE http://localhost:3000/subscriptions/1
```

---

## Entrance Logs API

### Καταγραφή εισόδου με QR scan
```bash
curl -X POST http://localhost:3000/entrance-logs \
  -H "Content-Type: application/json" \
  -d '{
    "member_id": 1,
    "member_name": "Γιώργος Παπαδόπουλος",
    "member_phone": "6912345678",
    "member_status": "active",
    "validation_status": "valid",
    "validation_message": "Καλώς ήρθατε!",
    "entrance_type": "qr_scan",
    "notes": "Είσοδος από κεντρική πόρτα"
  }'
```

### Καταγραφή μη έγκυρης εισόδου
```bash
curl -X POST http://localhost:3000/entrance-logs \
  -H "Content-Type: application/json" \
  -d '{
    "member_id": 2,
    "member_name": "Μαρία Κωνσταντίνου",
    "member_phone": "6987654321",
    "member_status": "expired",
    "validation_status": "invalid",
    "validation_message": "Η συνδρομή σας έχει λήξει",
    "entrance_type": "manual",
    "notes": "Ενημερώθηκε για ανανέωση"
  }'
```

### Λήψη όλων των καταγραφών (τελευταίες 100)
```bash
curl http://localhost:3000/entrance-logs?limit=100
```

### Λήψη καταγραφής με ID
```bash
curl http://localhost:3000/entrance-logs/1
```

### Σημερινές είσοδοι
```bash
curl http://localhost:3000/entrance-logs/today
```

### Είσοδοι ενός μέλους (τελευταίες 50)
```bash
curl http://localhost:3000/entrance-logs/member/1?limit=50
```

---

## Πλήρες Workflow Example

### 1. Δημιουργία πακέτου
```bash
curl -X POST http://localhost:3000/packages \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Εξαμηνιαία Premium",
    "category": "subscription",
    "duration": "6 months",
    "price": 270.00
  }'
```

Απάντηση:
```json
{
  "id": 1,
  "name": "Εξαμηνιαία Premium",
  "category": "subscription",
  "duration": "6 months",
  "price": 270.00,
  "active": 0,
  "created_at": "2026-01-17T10:00:00.000Z",
  "updated_at": "2026-01-17T10:00:00.000Z"
}
```

### 2. Δημιουργία μέλους
```bash
curl -X POST http://localhost:3000/members \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Δημήτρης Αντωνίου",
    "phone": "6901234567",
    "email": "dimitris@example.com",
    "expiry": "2026-07-17",
    "package": "Εξαμηνιαία Premium",
    "status": "active"
  }'
```

Απάντηση:
```json
{
  "id": 1,
  "name": "Δημήτρης Αντωνίου",
  "phone": "6901234567",
  "email": "dimitris@example.com",
  "status": "active",
  "expiry": "2026-07-17",
  "package": "Εξαμηνιαία Premium",
  "photo_url": null,
  "card_lost": false,
  "created_at": "2026-01-17T10:05:00.000Z",
  "updated_at": "2026-01-17T10:05:00.000Z"
}
```

### 3. Δημιουργία συνδρομής
```bash
curl -X POST http://localhost:3000/subscriptions \
  -H "Content-Type: application/json" \
  -d '{
    "member_id": 1,
    "package_id": 1,
    "start_date": "2026-01-17T00:00:00Z",
    "end_date": "2026-07-17T00:00:00Z",
    "amount_paid": 270.00,
    "payment_date": "2026-01-17T10:05:00Z",
    "status": "active"
  }'
```

### 4. Καταγραφή εισόδου
```bash
curl -X POST http://localhost:3000/entrance-logs \
  -H "Content-Type: application/json" \
  -d '{
    "member_id": 1,
    "member_name": "Δημήτρης Αντωνίου",
    "member_phone": "6901234567",
    "member_status": "active",
    "validation_status": "valid",
    "validation_message": "Καλή προπόνηση!",
    "entrance_type": "qr_scan"
  }'
```

---

## JavaScript/TypeScript Examples

### Χρήση με fetch (Browser/Node.js)

```javascript
// Δημιουργία μέλους
async function createMember() {
  const response = await fetch('http://localhost:3000/members', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: 'Ελένη Γεωργίου',
      phone: '6912345678',
      email: 'eleni@example.com',
      expiry: '2026-12-31',
      package: 'Monthly Premium',
      status: 'active'
    })
  });

  const member = await response.json();
  console.log('Created member:', member);
  return member;
}

// Λήψη όλων των μελών
async function getAllMembers() {
  const response = await fetch('http://localhost:3000/members');
  const members = await response.json();
  console.log('All members:', members);
  return members;
}

// Αναζήτηση με τηλέφωνο
async function findMemberByPhone(phone) {
  const response = await fetch(`http://localhost:3000/members/phone/${phone}`);
  const member = await response.json();
  console.log('Found member:', member);
  return member;
}
```

### Χρήση με axios

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Δημιουργία πακέτου
const createPackage = async () => {
  const { data } = await api.post('/packages', {
    name: 'Annual VIP',
    category: 'subscription',
    duration: '12 months',
    price: 500.00
  });
  return data;
};

// Ενημέρωση μέλους
const updateMember = async (id, updates) => {
  const { data } = await api.patch(`/members/${id}`, updates);
  return data;
};
```

---

## Χρήσιμα Tips

1. **Swagger UI**: Για πιο εύκολη χρήση, άνοιξε το http://localhost:3000/api και δοκίμασε τα endpoints εκεί.

2. **Validation Errors**: Αν πάρεις 400 Bad Request, έλεγξε τα required fields και τους τύπους δεδομένων.

3. **Relations**: Όταν κάνεις GET request, τα related entities (subscriptions, entrance_logs) φορτώνονται αυτόματα.

4. **Dates**: Χρησιμοποίησε ISO 8601 format για ημερομηνίες: `2026-01-17T10:00:00Z`

5. **Enums**: Οι έγκυρες τιμές για enums:
   - MemberStatus: `active`, `expiring_soon`, `expired`
   - PackageCategory: `subscription`, `hourly`, `kids`
   - SubscriptionStatus: `active`, `expired`, `cancelled`
   - ValidationStatus: `valid`, `invalid`, `expiring_soon`
   - EntranceType: `qr_scan`, `manual`
