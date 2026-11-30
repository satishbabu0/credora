# 🛡️ Credora — Digital Credential Issuance and Verification Platform

<div align="center">

<img src="docs/images/home.png" alt="Credora Platform" width="100%"/>

### Every achievement deserves to be trusted.

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Deployment-000000?style=for-the-badge&logo=vercel)

**Issue • Manage • Verify**

[GitHub Repository](https://github.com/satishbabu0/credora)

</div>

---

## 📖 About the Project

Credora is a responsive digital credential issuance and verification platform designed to simplify the management, distribution and verification of academic and professional certificates.

The platform provides a centralized browser-based interface where institutions can issue digital credentials, students can access their certificates, and employers can verify credential status using unique certificate IDs or QR codes.

Credora demonstrates how modern React technologies can improve traditional certificate management workflows.

---

## 🎓 Academic Information

| Particular | Details |
|---|---|
| University | Lovely Professional University |
| Course Code | INT252 |
| Course Name | WEB APP DEVELOPMENT WITH REACTJS |
| Project Name | Credora |
| Faculty / Instructor | Vishal |
| Academic Session | Autumn 2026 |
| Assessment | Continuous Assessment 3 |

---

## 🎯 Problem Statement

Traditional certificate verification involves manual documentation, institutional communication and time-consuming authentication processes.

Common challenges include:

- Difficulty verifying certificate authenticity.
- Manual certificate issuance and management.
- Limited accessibility to academic credentials.
- Delayed verification processes.
- Lack of organized credential lifecycle tracking.

Credora addresses these challenges through a digital credential management and verification prototype.

---

## 🚀 Key Features

| Feature | Description |
|---|---|
| Digital Credential Issuance | Generate certificates with unique identification numbers. |
| Public Verification | Verify certificate status without signing in. |
| QR Code Generation | Generate scannable verification links. |
| QR Scanner | Scan credentials using a camera or uploaded QR image. |
| Student Portal | Access and manage personal credentials. |
| Administrator Portal | Issue, manage and revoke certificates. |
| Bulk CSV Issuance | Upload multiple certificate records with row validation. |
| PDF Generation | Download demonstration certificates with embedded QR codes. |
| Role-Based Navigation | Separate administrator and student interfaces. |
| Audit History | Track issuance, verification and status changes. |
| Persistent Storage | Preserve application data using localStorage. |
| Responsive Interface | Support mobile, tablet and desktop screens. |

---

## 🖥️ Application Screenshots

The following screenshots are earlier design references from the project documentation.

### 1. Landing Page

<img src="docs/images/home.png" alt="Credora landing page" width="100%"/>

### 2. How It Works

<img src="docs/images/workflow.png" alt="Credential verification workflow" width="100%"/>

### 3. Platform Highlights

<img src="docs/images/highlights.png" alt="Credora platform features" width="100%"/>

### 4. Authentication Interface

<img src="docs/images/login.png" alt="Credora login interface" width="100%"/>

### 5. Frequently Asked Questions

<img src="docs/images/faq.png" alt="Credora FAQ section" width="100%"/>
 
### 6. Student Dashboard

![Student Dashboard](docs/images/student-dashboard.png)


---

## ⚙️ How Credora Works

```mermaid
flowchart LR
    A[Institution Administrator] --> B[Issue Certificate]
    B --> C[Generate Unique ID]
    C --> D[Generate QR Code]
    D --> E[Student Portal]
    E --> F[Download PDF]
    F --> G[Public Verification]
    G --> H{Credential Status}
    H --> I[Valid]
    H --> J[Expired]
    H --> K[Revoked]
```

1. The administrator enters recipient and program details.
2. Credora generates a unique certificate ID.
3. A verification QR code is generated.
4. The student accesses the credential through the student portal.
5. A verifier searches the certificate ID or scans its QR code.
6. The application displays the current certificate status.

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[React User Interface] --> B[React Router]
    B --> C[Public Pages]
    B --> D[Student Portal]
    B --> E[Administrator Portal]
    C --> F[Credora Context]
    D --> F
    E --> F
    F --> G[useReducer]
    G --> H[localStorage]
    F --> I[QR Code Generator]
    F --> J[PDF Generator]
    F --> K[Audit History]
```

The application follows a modular component-based architecture using centralized state management.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Component-based frontend development |
| JavaScript ES6+ | Application logic |
| JSX | React user interface development |
| Vite | Development server and build tool |
| React Router | Client-side routing |
| Tailwind CSS | Responsive styling |
| CSS3 | Custom interface design |
| Context API | Global state management |
| useReducer | Centralized state transitions |
| localStorage | Browser-based data persistence |
| Lucide React | Interface icons |
| Recharts | Dashboard visualizations |
| Papa Parse | CSV parsing |
| jsPDF | PDF certificate generation |
| QRCode | QR code generation |
| html5-qrcode | Camera and image QR scanning |
| Prettier | Source code formatting |
| Git and GitHub | Version control |
| Vercel | Application deployment |

---

## 📁 Project Structure

```text
Credora/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vercel.json
├── README.md
├── docs/
│   └── images/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   └── style.css
    ├── context/
    │   └── store.jsx
    ├── data/
    │   └── seedData.js
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── StatusBadge.jsx
    │   ├── CredentialCard.jsx
    │   └── QRModal.jsx
    └── pages/
        ├── Home.jsx
        ├── Verify.jsx
        ├── ScanQR.jsx
        ├── Login.jsx
        ├── StudentDashboard.jsx
        └── AdminDashboard.jsx
```

---

## ⚛️ React Concepts Implemented

| React Concept | Implementation |
|---|---|
| JSX | Rendering application interfaces |
| Functional Components | Reusable pages and UI components |
| Props | Passing credential and status information |
| useState | Forms, filters and interactive elements |
| useEffect | Persistence and lifecycle operations |
| useContext | Accessing centralized application state |
| useReducer | Managing application state transitions |
| Context API | Global authentication and credential state |
| Custom Hooks | Reusable application logic |
| React Router | Static and dynamic routes |
| Protected Routes | Role-based navigation |
| Conditional Rendering | Credential status and role-specific interfaces |
| Event Handling | Forms, buttons and user interactions |
| List Rendering | Credential cards and audit records |
| Error Boundary | Handling rendering errors |

---

## 👥 User Roles

### Institution Administrator

- Access the administration dashboard.
- Issue individual digital credentials.
- Upload certificates using CSV files.
- Search and filter certificate records.
- Revoke and restore credentials.
- Inspect audit and verification history.

### Student

- Register and sign in.
- View personal credentials.
- Check certificate status.
- Download demonstration PDF certificates.
- Generate and share verification QR codes.

### Public Verifier

- Verify certificates without authentication.
- Search using a unique certificate ID.
- Scan QR codes.
- View public credential details and status.

---

## 🟢 Credential Status

| Status | Meaning |
|---|---|
| 🟢 VALID | Credential is currently active. |
| 🟡 EXPIRED | Credential has passed its expiry date. |
| 🔴 REVOKED | Credential has been invalidated. |
| ⚪ NOT FOUND | Certificate ID does not exist in the current browser data. |

---

## 🔐 Demo Login Credentials

### Administrator Account

| Field | Value |
|---|---|
| Email | admin@credora.demo |
| Password | Demo@123 |

### Student Account

| Field | Value |
|---|---|
| Email | student@credora.demo |
| Password | Demo@123 |

Demo quick-fill options are available on the login page.

Use only demonstration credentials.

---

## 🔍 Sample Certificate IDs

| Certificate ID | Initial Status |
|---|---|
| CRD-2026-000001 | VALID |
| CRD-2026-000002 | EXPIRED |
| CRD-2026-000003 | REVOKED |
| CRD-2026-000004 | VALID |
| CRD-2026-000005 | VALID |

---

## 💻 Installation and Setup

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- Git
- Visual Studio Code

### 1. Clone the repository

```bash
git clone https://github.com/satishbabu0/credora.git
```

### 2. Navigate to the project

```bash
cd credora
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

```text
http://localhost:5173
```

### 5. Create a production build

```bash
npm run build
```

### 6. Preview the production build

```bash
npm run preview
```

---

## 🌐 Application Routes

| Route | Description |
|---|---|
| / | Home page |
| /verify | Public verification |
| /verify/:certificateId | Dynamic certificate verification |
| /scan | QR scanner |
| /how-it-works | Platform workflow |
| /about | Project information |
| /login | User authentication |
| /register | Student registration |
| /student/dashboard | Student dashboard |
| /student/certificates | Student credentials |
| /admin/dashboard | Administrator dashboard |
| /admin/issue | Certificate issuance |
| /admin/certificates | Certificate management |
| /admin/audit | Audit history |

---

## 🚢 Deployment

Credora supports deployment using Vercel.

| Configuration | Value |
|---|---|
| Framework Preset | Vite |
| Build Command | npm run build |
| Install Command | npm install |
| Output Directory | dist |
| Environment Variables | Not required for demo |

The vercel.json configuration supports client-side routing.

---

## 🧪 Testing and Validation

| Test | Status |
|---|---|
| Dependency Installation | Passed |
| Prettier Code Formatting | Passed |
| npm Security Audit | 0 vulnerabilities reported |
| Production Build | Passed |
| Manual Functional Testing | To be verified |
| Camera and QR Testing | To be verified |
| Deployment Testing | To be verified |

### Functional Testing Checklist

- [ ] Administrator authentication
- [ ] Student authentication
- [ ] Student registration
- [ ] Individual certificate issuance
- [ ] Bulk CSV issuance
- [ ] Public certificate verification
- [ ] Certificate revocation
- [ ] QR code generation
- [ ] QR image scanning
- [ ] PDF certificate download
- [ ] Browser data persistence
- [ ] Mobile responsiveness
- [ ] Demo data reset

---

## 🔒 Security and Current Limitations

Credora is an academic frontend prototype designed to demonstrate React application development.

- Application data is stored in browser localStorage.
- Demo passwords are stored locally and are not suitable for real accounts.
- Client-side role guards are not server-side authorization.
- Newly issued credentials do not synchronize across devices.
- QR verification requires matching certificate data in the receiving browser.
- Audit checksums demonstrate integrity tracking but are not cryptographically immutable.
- Generated PDFs are demonstration documents, not officially signed certificates.
- Camera scanning requires HTTPS or localhost.

Production use would require secure backend authentication, database persistence and server-side credential verification.

---

## 🔮 Future Enhancements

- Secure backend API integration.
- Cloud database integration.
- Password hashing and secure authentication.
- Institution-level access control.
- Email notifications.
- Cross-device credential synchronization.
- Digitally signed certificates.
- Advanced analytics.
- Cryptographic audit verification.
- Multi-institution credential management.

---

## 👨‍💻 Development Team

| Team Member | Registration Number |
|---|---|
| Kodi Satish Babu | 12412862 |
| Pudi Amar | 12414995 |
| Kankipati Ramya Sri Amani | 12413634 |

### Submitted To

**Vishal**

Faculty — WEB APP DEVELOPMENT WITH REACTJS

### Lovely Professional University

Course : INT252 | WEB APP DEVELOPMENT WITH REACTJS

---

## 📌 Conclusion

Credora demonstrates the practical application of React concepts in developing a responsive digital credential management platform.

The project integrates reusable components, centralized state management, dynamic routing, form validation, QR code processing and PDF generation into a unified application.

---

<div align="center">

### 🛡️ CREDORA

**Every achievement deserves to be trusted.**

Developed as an academic project at Lovely Professional University.

![Made with React](https://img.shields.io/badge/Made%20with-React-61DAFB?style=for-the-badge&logo=react&logoColor=black)

⭐ Star this repository if you find the project useful.

</div>
