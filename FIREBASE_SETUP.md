# Firebase Setup Guide

This guide will help you set up Firebase services (Authentication, Firestore, and Storage) for your joeher.dev application.

## 🚀 Quick Start

The Firebase services are already configured and ready to use! Here's what's been set up:

### ✅ What's Included

1. **Firebase Authentication**
   - Email/password authentication
   - Google sign-in
   - Password reset functionality
   - User profile management

2. **Cloud Firestore**
   - Real-time database operations
   - Collection and document management
   - Query utilities with filtering and ordering

3. **Cloud Storage**
   - File upload with progress tracking
   - File management (delete, list, metadata)
   - Automatic path generation

## 📁 Project Structure

```
src/
├── hooks/
│   ├── useAuth.ts          # Authentication hook
│   ├── useFirestore.ts     # Firestore operations hook
│   ├── useStorage.ts       # Storage operations hook
│   └── index.ts            # Export all hooks
├── components/
│   ├── Auth/
│   │   ├── LoginForm.tsx   # Login/signup form
│   │   └── UserProfile.tsx # User profile display
│   ├── Firestore/
│   │   └── TodoList.tsx    # Firestore demo with todos
│   ├── Storage/
│   │   └── FileUpload.tsx  # File upload demo
│   └── App.tsx             # Main app with tabs
└── utils/
    └── index.ts            # Firebase configuration
```

## 🔧 Configuration

### Current Configuration
Your Firebase project is already configured with these settings:
- **Project ID**: `joher-div`
- **Auth Domain**: `joher-div.firebaseapp.com`
- **Storage Bucket**: `joher-div.firebasestorage.app`

### Environment Variables (Optional)
For better security, you can move the configuration to environment variables:

1. Copy `.env.example` to `.env.local`
2. Fill in your Firebase configuration values
3. Update `src/utils/index.ts` to use environment variables

## 🛠 Firebase Console Setup

### 1. Authentication Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project (`joher-div`)
3. Navigate to **Authentication** > **Sign-in method**
4. Enable the following providers:
   - **Email/Password**: Enable
   - **Google**: Enable (configure OAuth consent screen)

### 2. Firestore Setup
1. Navigate to **Firestore Database**
2. Create database in **test mode** (for development)
3. Choose a location (e.g., `us-central1`)

### 3. Storage Setup
1. Navigate to **Storage**
2. Get started with default rules
3. Choose the same location as Firestore

### 4. Security Rules

#### Firestore Rules (Development)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only access their own data
    match /todos/{document} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
    }
    
    // Allow users to create todos
    match /todos/{document} {
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

#### Storage Rules (Development)
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Users can upload to their own folder
    match /users/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 🎯 Usage Examples

### Authentication
```typescript
import { useAuth } from './hooks'

function MyComponent() {
  const { user, signIn, signUp, logout, loading, error } = useAuth()
  
  // Sign in
  await signIn('email@example.com', 'password')
  
  // Sign up
  await signUp('email@example.com', 'password', 'Display Name')
  
  // Sign out
  await logout()
}
```

### Firestore
```typescript
import { useCollection, useDocument, firestoreUtils } from './hooks'

function TodoComponent() {
  // Get collection with query
  const { data: todos, addDocument } = useCollection('todos', [
    firestoreUtils.where('userId', '==', user.uid),
    firestoreUtils.orderBy('createdAt', 'desc')
  ])
  
  // Add document
  await addDocument({
    title: 'New Todo',
    completed: false,
    userId: user.uid,
    createdAt: new Date()
  })
}
```

### Storage
```typescript
import { useStorage } from './hooks'

function UploadComponent() {
  const { uploadFile, uploadState } = useStorage()
  
  // Upload file with progress
  const downloadURL = await uploadFile(
    file, 
    `users/${user.uid}/uploads/${file.name}`,
    (progress) => console.log(`Upload progress: ${progress}%`)
  )
}
```

## 🔥 Firebase Emulators (Development)

For local development, you can use Firebase emulators:

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init emulators`
4. Start emulators: `firebase emulators:start`

The app will automatically connect to emulators in development mode.

## 🚨 Security Notes

1. **Never commit API keys** to version control
2. **Use environment variables** for sensitive configuration
3. **Set up proper security rules** before going to production
4. **Enable App Check** for additional security
5. **Monitor usage** in Firebase Console

## 📚 Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [React Firebase Hooks](https://github.com/CSFrequency/react-firebase-hooks)
- [Firebase Security Rules](https://firebase.google.com/docs/rules)
- [Firebase Emulator Suite](https://firebase.google.com/docs/emulator-suite)

## 🐛 Troubleshooting

### Common Issues

1. **CORS errors**: Make sure your domain is added to Firebase Auth authorized domains
2. **Permission denied**: Check your Firestore/Storage security rules
3. **Emulator connection**: Ensure emulators are running and ports are correct
4. **Build errors**: Make sure all Firebase packages are installed

### Getting Help

- Check the browser console for detailed error messages
- Review Firebase Console logs
- Ensure your Firebase project is properly configured
- Verify security rules allow your operations
