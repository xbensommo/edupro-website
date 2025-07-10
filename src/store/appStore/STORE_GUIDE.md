# AppStore Store Guide

> **Enterprise Pinia + Firestore**  
> *Generated on July 4, 2025 at 02:11 PM*

## Table of Contents
1. [Firestore Fundamentals](#-firestore-fundamentals)
2. [Store Structure](#-store-structure)
3. [Collections](#-collections-documentation)
4. [Authentication](#-firebase-authentication)
5. [Activity Logging](#-activity-logging)
5. [Best Practices](#-enterprise-best-practices)

## 🔥 Firestore Fundamentals
### Core Operations:
```javascript
// Initialize
import { getFirestore } from 'firebase/firestore';
const db = getFirestore(app);

// CRUD Operations
const docRef = doc(db, 'collection', 'id');       // Document reference
const colRef = collection(db, 'collection');      // Collection reference

await getDoc(docRef);                             // Read document
await addDoc(colRef, { data });                   // Create document
await updateDoc(docRef, { updatedField: value }); // Update document
await deleteDoc(docRef);                          // Delete document

// Querying
const q = query(
  colRef, 
  where('status', '==', 'active'),
  orderBy('createdAt', 'desc'),
  limit(25)
);
const snapshot = await getDocs(q);
```

### Real-time Listeners:
```javascript
const unsubscribe = onSnapshot(q, (snapshot) => {
  snapshot.docChanges().forEach((change) => {
    if (change.type === 'added') console.log('New: ', change.doc.data());
  });
});

// Cleanup when component unmounts
onUnmounted(() => unsubscribe());
```

## 🏗️ Store Structure
```
stores/
└── appStore/
    ├── actions/               # Firestore operations
    ├── index.js               # Pinia store definition
    └── STORE_GUIDE.md         # This documentation
```

## 📚 Collections Documentation
### Clients Collection

**Firestore Fundamentals:**
- `collection()`: References a Firestore collection
- `doc()`: References a specific document
- `getDoc()`: Fetches a document once
- `onSnapshot()`: Real-time document listener
- `query()`: Creates complex queries
- `addDoc()`: Creates new documents
- `updateDoc()`: Updates existing documents
- `deleteDoc()`: Removes documents

**State Structure:**
```javascript
clients: {
  items: [],          // Firestore documents
  lastVisible: null,  // Pagination cursor (startAfter)
  hasMore: true,      // More documents available
  filters: {},        // Firestore where() clauses
  orderBy: {          // Firestore orderBy()
    field: 'createdAt',
    direction: 'desc'
  },
  pageSize: 10,       // Firestore limit()
  search: {           // Firestore text search
    term: '',
    field: 'name',
    results: [],
    isActive: false
  }
}
```

**Actions:**
- `fetchInitialPageClients(options)`: Initial query (uses Firestore's `query()`)
- `fetchNextPageClients()`: Pagination (uses `startAfter()`)
- `applyClientsFilters(filters)`: Converts to Firestore `where()` clauses
- `changeClientsSorting(field, direction)`: Updates `orderBy()`
- `searchClients(term, field)`: Implements Firestore text search
- `addClients(data)`: Uses Firestore `addDoc()`
- `updateClients(id, data)`: Uses Firestore `updateDoc()`
- `deleteClients(id)`: Uses Firestore `deleteDoc()`
- `assignClientsRoles(userId, roles)`: Updates custom claims
- `revokeClientsRoles(userId, roles)`: Modifies custom claims

**Example Usage:**
```javascript
// Initialize with Firestore query
await store.fetchInitialPageClients({
  pageSize: 20,
  filters: { status: 'active' },  // → where('status', '==', 'active')
  orderBy: { field: 'name', direction: 'asc' }  // → orderBy('name', 'asc')
});

// Add new document (Firestore addDoc)
await store.addClients({
  name: 'New Item',
  createdAt: serverTimestamp()  // Use Firestore timestamps
});

// Text search (Firestore query constraints)
await store.searchClients('premium', 'category');
```


### Clientsubmissions Collection

**Firestore Fundamentals:**
- `collection()`: References a Firestore collection
- `doc()`: References a specific document
- `getDoc()`: Fetches a document once
- `onSnapshot()`: Real-time document listener
- `query()`: Creates complex queries
- `addDoc()`: Creates new documents
- `updateDoc()`: Updates existing documents
- `deleteDoc()`: Removes documents

**State Structure:**
```javascript
clientsubmissions: {
  items: [],          // Firestore documents
  lastVisible: null,  // Pagination cursor (startAfter)
  hasMore: true,      // More documents available
  filters: {},        // Firestore where() clauses
  orderBy: {          // Firestore orderBy()
    field: 'createdAt',
    direction: 'desc'
  },
  pageSize: 10,       // Firestore limit()
  search: {           // Firestore text search
    term: '',
    field: 'name',
    results: [],
    isActive: false
  }
}
```

**Actions:**
- `fetchInitialPageClientsubmissions(options)`: Initial query (uses Firestore's `query()`)
- `fetchNextPageClientsubmissions()`: Pagination (uses `startAfter()`)
- `applyClientsubmissionsFilters(filters)`: Converts to Firestore `where()` clauses
- `changeClientsubmissionsSorting(field, direction)`: Updates `orderBy()`
- `searchClientsubmissions(term, field)`: Implements Firestore text search
- `addClientsubmissions(data)`: Uses Firestore `addDoc()`
- `updateClientsubmissions(id, data)`: Uses Firestore `updateDoc()`
- `deleteClientsubmissions(id)`: Uses Firestore `deleteDoc()`

**Example Usage:**
```javascript
// Initialize with Firestore query
await store.fetchInitialPageClientsubmissions({
  pageSize: 20,
  filters: { status: 'active' },  // → where('status', '==', 'active')
  orderBy: { field: 'name', direction: 'asc' }  // → orderBy('name', 'asc')
});

// Add new document (Firestore addDoc)
await store.addClientsubmissions({
  name: 'New Item',
  createdAt: serverTimestamp()  // Use Firestore timestamps
});

// Text search (Firestore query constraints)
await store.searchClientsubmissions('premium', 'category');
```


### Recentactivity Collection

**Firestore Fundamentals:**
- `collection()`: References a Firestore collection
- `doc()`: References a specific document
- `getDoc()`: Fetches a document once
- `onSnapshot()`: Real-time document listener
- `query()`: Creates complex queries
- `addDoc()`: Creates new documents
- `updateDoc()`: Updates existing documents
- `deleteDoc()`: Removes documents

**State Structure:**
```javascript
recentactivity: {
  items: [],          // Firestore documents
  lastVisible: null,  // Pagination cursor (startAfter)
  hasMore: true,      // More documents available
  filters: {},        // Firestore where() clauses
  orderBy: {          // Firestore orderBy()
    field: 'createdAt',
    direction: 'desc'
  },
  pageSize: 10,       // Firestore limit()
  search: {           // Firestore text search
    term: '',
    field: 'name',
    results: [],
    isActive: false
  }
}
```

**Actions:**
- `fetchInitialPageRecentactivity(options)`: Initial query (uses Firestore's `query()`)
- `fetchNextPageRecentactivity()`: Pagination (uses `startAfter()`)
- `applyRecentactivityFilters(filters)`: Converts to Firestore `where()` clauses
- `changeRecentactivitySorting(field, direction)`: Updates `orderBy()`
- `searchRecentactivity(term, field)`: Implements Firestore text search
- `addRecentactivity(data)`: Uses Firestore `addDoc()`
- `updateRecentactivity(id, data)`: Uses Firestore `updateDoc()`
- `deleteRecentactivity(id)`: Uses Firestore `deleteDoc()`

**Example Usage:**
```javascript
// Initialize with Firestore query
await store.fetchInitialPageRecentactivity({
  pageSize: 20,
  filters: { status: 'active' },  // → where('status', '==', 'active')
  orderBy: { field: 'name', direction: 'asc' }  // → orderBy('name', 'asc')
});

// Add new document (Firestore addDoc)
await store.addRecentactivity({
  name: 'New Item',
  createdAt: serverTimestamp()  // Use Firestore timestamps
});

// Text search (Firestore query constraints)
await store.searchRecentactivity('premium', 'category');
```


### Payments Collection

**Firestore Fundamentals:**
- `collection()`: References a Firestore collection
- `doc()`: References a specific document
- `getDoc()`: Fetches a document once
- `onSnapshot()`: Real-time document listener
- `query()`: Creates complex queries
- `addDoc()`: Creates new documents
- `updateDoc()`: Updates existing documents
- `deleteDoc()`: Removes documents

**State Structure:**
```javascript
payments: {
  items: [],          // Firestore documents
  lastVisible: null,  // Pagination cursor (startAfter)
  hasMore: true,      // More documents available
  filters: {},        // Firestore where() clauses
  orderBy: {          // Firestore orderBy()
    field: 'createdAt',
    direction: 'desc'
  },
  pageSize: 10,       // Firestore limit()
  search: {           // Firestore text search
    term: '',
    field: 'name',
    results: [],
    isActive: false
  }
}
```

**Actions:**
- `fetchInitialPagePayments(options)`: Initial query (uses Firestore's `query()`)
- `fetchNextPagePayments()`: Pagination (uses `startAfter()`)
- `applyPaymentsFilters(filters)`: Converts to Firestore `where()` clauses
- `changePaymentsSorting(field, direction)`: Updates `orderBy()`
- `searchPayments(term, field)`: Implements Firestore text search
- `addPayments(data)`: Uses Firestore `addDoc()`
- `updatePayments(id, data)`: Uses Firestore `updateDoc()`
- `deletePayments(id)`: Uses Firestore `deleteDoc()`

**Example Usage:**
```javascript
// Initialize with Firestore query
await store.fetchInitialPagePayments({
  pageSize: 20,
  filters: { status: 'active' },  // → where('status', '==', 'active')
  orderBy: { field: 'name', direction: 'asc' }  // → orderBy('name', 'asc')
});

// Add new document (Firestore addDoc)
await store.addPayments({
  name: 'New Item',
  createdAt: serverTimestamp()  // Use Firestore timestamps
});

// Text search (Firestore query constraints)
await store.searchPayments('premium', 'category');
```


## 🔐 Firebase Authentication

### Core Concepts:
- `createUserWithEmailAndPassword()`: User registration
- `signInWithEmailAndPassword()`: Authentication
- `sendPasswordResetEmail()`: Password recovery
- `updateProfile()`: Profile management
- `onAuthStateChanged()`: Session persistence
- Custom Claims: Role-based permissions

**Methods:**
- `login(email, password)`: Uses `signInWithEmailAndPassword()`
- `signUp(email, password, profileData)`: Uses `createUserWithEmailAndPassword()`
- `sendPasswordReset(email)`: Uses `sendPasswordResetEmail()`
- `updateProfile(profileData)`: Uses `updateProfile()`
- `changePassword(newPassword)`: Uses `reauthenticateWithCredential()`

**Security Example:**
```javascript
// Firebase Security Rules
match /users/{userId} {
  allow read: if request.auth != null;
  allow write: if request.auth.token.admin == true;
}
```


## 📝 Activity Logging
### Implementation:
```javascript
// Firestore collection structure
activities/
  ├── activityId
  │   ├── type: 'USER_UPDATE'
  │   ├── userId: 'user_123'
  │   ├── timestamp: serverTimestamp()
  │   └── metadata: { ... }
```

## 🏆 Enterprise Best Practices
### Firestore Optimization:
```javascript
// ✅ Composite indexes for queries
// ✅ Security rules with request.auth
// ✅ Batched writes for atomic operations
// ✅ Server timestamps for consistency

// ❌ Avoid deep nesting (max 100 levels)
// ❌ Avoid frequent document writes (>1/sec)
```

### Security Rules:
```javascript
// Example role-based access
match /orders/{orderId} {
  allow read: if request.auth != null;
  allow create: if request.auth.token.roles.has('orderManager');
  allow update: if resource.data.userId == request.auth.uid;
  allow delete: if false;  // Disable deletes
}
```

---

> **Firestore Pro Tip**  
> Use `serverTimestamp()` instead of client-side dates for consistency across devices
> 
> *Documentation generated by Pinia/Firestore Store Generator v3.0*
