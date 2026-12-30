
# 📚 BookNook – Client

BookNook is a modern online library management platform where users can explore books, view book details, borrow books, and manage their borrowed books through a simple and user-friendly interface.

## 🌐 Live Website

[Visit BookNook](https://booknook-silk.vercel.app)

## ✨ Key Features

- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.
- **User Authentication:** Register and log in using email and password.
- **Google Authentication:** Sign in or register using a Google account.
- **Browse Books:** Explore the available book collection.
- **Book Details:** View detailed information about individual books.
- **Borrow Books:** Borrow available books for seven days.
- **My Borrows:** View and manage borrowed books.
- **Return Books:** Return borrowed books through the dashboard.
- **Add Books:** Authenticated users can add new books.
- **Theme Support:** Switch between light and dark themes.
- **Modern UI:** Clean interface with reusable components.

## 🛠️ Technologies Used

### Frontend
- Next.js
- React.js
- TypeScript
- Tailwind CSS
- Shadcn UI
- Lucide React Icons

### Authentication
- Better Auth
- Google OAuth
- JWT Authentication

### API & Database Integration
- REST API
- Express.js Backend
- MongoDB

### Development Tools
- Git & GitHub
- VS Code
- npm
- Vercel

## 📂 Project Structure

```text
cat-ron-client/
├── public/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   ├── add-book/
│   │   ├── all-books/
│   │   ├── api/
│   │   │   └── auth/
│   │   ├── my-borrows/
│   │   ├── my-books/
│   │   ├── my-profile/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   ├── hooks/
│   └── lib/
├── .env.example
├── next.config.ts
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_CLIENT_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd cat-ron-client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_BASE_URL=http://localhost:5000

BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000

BETTER_AUTH_SECRET=your_better_auth_secret

BETTER_AUTH_TRUSTED_ORIGINS=http://localhost:3000

MONGODB_URI=your_mongodb_connection_string

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

Use the matching environment variable names and configuration from your actual project. Never commit real secrets or credentials to GitHub.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔗 Backend API

BookNook uses a separate Express.js backend.

- **Backend Repository:** YOUR_SERVER_REPOSITORY_URL
- **Local API URL:** `http://localhost:5000`
- **Books API:** `GET /books`

## 🚀 Deployment

The frontend is deployed using Vercel.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Deploy the application.
5. Configure Google OAuth redirect URLs for the production domain.

## 👨‍💻 Developer

**MD Moshiour Rahaman Munna**

- GitHub: [@moshiourcodes](https://github.com/moshiourcodes)
- LinkedIn: [MD Moshiour Rahaman Munna](https://www.linkedin.com/in/moshiour-rahaman-munna-275145380/)

---

⭐ If you like this project, don't forget to give it a star!
