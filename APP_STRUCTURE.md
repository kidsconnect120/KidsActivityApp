# KidsConnect App Structure

## Navigation Flow

```mermaid
graph TD
    A[Splash Screen] --> B[Login/Register]
    B --> C[Main App Tabs]
    
    C --> D[Home Tab]
    C --> E[Activities Tab]
    C --> F[Connections Tab]
    C --> G[Messages Tab]
    C --> H[Profile Tab]
    
    D --> I[Welcome Screen]
    
    E --> J[Activities List]
    E --> K[Activity Detail]
    E --> L[Create Activity]
    E --> M[Search Activities]
    
    F --> N[Connections List]
    F --> O[Connection Detail]
    
    G --> P[Messages List]
    G --> Q[Message Thread]
    
    H --> R[Profile Detail]
    H --> S[Edit Profile]
    H --> T[Child Management]
    
    B --> U[Login Screen]
    B --> V[Register Screen]
    
    J --> K
    L --> J
    M --> J
    N --> O
    P --> Q
    R --> S
    R --> T
```

## Component Hierarchy

```mermaid
graph TD
    A[App Root]
    A --> B[Tab Navigator]
    
    B --> C[Home Stack]
    B --> D[Activities Stack]
    B --> E[Connections Stack]
    B --> F[Messages Stack]
    B --> G[Profile Stack]
    
    C --> H[Home Screen]
    H --> I[HelloWave]
    H --> J[Themed Components]
    
    D --> K[Activities List]
    D --> L[Activity Detail]
    D --> M[Create Activity]
    D --> N[Search]
    
    K --> O[ActivityCard]
    L --> P[Themed Components]
    M --> Q[Form Inputs]
    N --> R[Search Inputs]
    
    E --> S[Connections Screen]
    E --> T[Connection Detail]
    S --> U[Connection Cards]
    
    F --> V[Messages Screen]
    F --> W[Message Detail]
    V --> X[Message Cards]
    
    G --> Y[Profile Screen]
    G --> Z[Edit Profile]
    G --> AA[Child Management]
    
    Y --> AB[ChildCard]
    Y --> AC[Themed Components]
    AA --> AD[Form Inputs]
```

## Data Flow

```mermaid
graph TD
    A[User Actions]
    A --> B[Service Layer]
    B --> C[Data Models]
    C --> D[UI Components]
    D --> E[State Management]
    E --> A
    
    B --> F[ActivityService]
    B --> G[UserService]
    
    F --> H[Activity Model]
    G --> I[User Model]
    I --> J[Child Model]
    
    H --> K[Activities UI]
    I --> L[Profile UI]
    J --> M[Child UI]
```

## File Structure

```
KidsActivityApp/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── activities-list.tsx
│   │   ├── connections.tsx
│   │   ├── messages.tsx
│   │   └── profile.tsx
│   ├── _layout.tsx
│   ├── activity-detail.tsx
│   ├── create-activity.tsx
│   ├── login.tsx
│   ├── register.tsx
│   └── search.tsx
├── components/
│   ├── ui/
│   ├── ActivityCard.tsx
│   ├── ChildCard.tsx
│   ├── hello-wave.tsx
│   ├── parallax-scroll-view.tsx
│   ├── themed-text.tsx
│   └── themed-view.tsx
├── constants/
│   └── theme.ts
├── models/
│   ├── Activity.ts
│   └── User.ts
├── services/
│   ├── activityService.ts
│   └── userService.ts
├── app.json
├── package.json
├── tsconfig.json
├── README.md
└── PROJECT_SUMMARY.md
```

This structure provides a clear overview of the KidsConnect application architecture, showing how different components, screens, and services interact with each other.