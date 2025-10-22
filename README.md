<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

# 🎬 Veo Studio

**AI-Powered Video Generation Platform**

A secure, production-ready Next.js application for generating videos using Google's Gemini AI (Veo 3.1 model) with authentication, rate limiting, and a modern UI.

[![Next.js](https://img.shields.io/badge/Next.js-16.0-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Apache%202.0-green.svg)](LICENSE)

[View in AI Studio](https://ai.studio/apps/drive/1e73AauSRSF2wTYtGrGS3dMDp0vGFd1KT) • [Report Bug](https://github.com/PrashantPatil10178/veo-3.1/issues) • [Request Feature](https://github.com/PrashantPatil10178/veo-3.1/issues)

</div>

---

## ✨ Features

### 🎥 Video Generation
- **Text-to-Video** - Generate videos from text descriptions
- **Frames-to-Video** - Create videos from start/end frame images
- **References-to-Video** - Use reference images and style guides
- **Video Extension** - Extend existing videos (720p)
- **Multiple Models** - Support for Veo 3.1 Fast and Veo 3.1
- **Flexible Settings** - Custom aspect ratios (16:9, 9:16) and resolutions (720p, 1080p)

### 🔐 Security
- **JWT Authentication** - Secure token-based authentication
- **Protected Routes** - Middleware-based route protection
- **Hidden API Keys** - Server-side API key management
- **Rate Limiting** - Token-based request limiting (10 requests/hour)
- **HTTP-Only Cookies** - Secure session management

### 🎨 User Experience
- **Modern UI** - Built with Tailwind CSS
- **Download Videos** - One-click video downloads
- **Real-time Progress** - Loading indicators during generation
- **Error Handling** - User-friendly error messages
- **Responsive Design** - Works on all device sizes

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and **pnpm** (or npm/yarn)
- **Google Gemini API Key** - Get yours at [ai.google.dev](https://ai.google.dev)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/PrashantPatil10178/veo-3.1.git
   cd veo-3.1
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your credentials:
   ```env
   # Gemini API Key (get from https://aistudio.google.com/apikey)
   GEMINI_API_KEY=your_gemini_api_key_here
   
   # JWT Secret (generate with: openssl rand -base64 32)
   JWT_SECRET=your-super-secret-jwt-key
   
   # Authentication Credentials
   AUTH_USERNAME=admin
   AUTH_PASSWORD=your_secure_password
   ```

4. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📖 Usage

### Authentication

1. Navigate to the login page
2. Enter your credentials (set in `.env.local`)
3. You'll be redirected to the video studio

### Generating Videos

1. **Choose a generation mode:**
   - Text to Video
   - Frames to Video
   - References to Video
   - Extend Video

2. **Configure settings:**
   - Select model (Veo 3.1 or Veo 3.1 Fast)
   - Choose aspect ratio (16:9 or 9:16)
   - Select resolution (720p or 1080p)

3. **Add your content:**
   - Write a detailed prompt
   - Upload images (if applicable)
   - Adjust advanced settings

4. **Generate and download:**
   - Click "Generate Video"
   - Wait for processing (can take several minutes)
   - Download your video when ready

---

## 🏗️ Tech Stack

### Core
- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[React 19](https://react.dev/)** - UI library

### Styling
- **[Tailwind CSS 3](https://tailwindcss.com/)** - Utility-first CSS
- **[Lucide React](https://lucide.dev/)** - Beautiful icons

### AI & APIs
- **[@google/genai](https://www.npmjs.com/package/@google/genai)** - Google Gemini AI SDK
- **Veo 3.1** - State-of-the-art video generation model

### Authentication & Security
- **[jose](https://github.com/panva/jose)** - JWT tokens
- **[bcryptjs](https://www.npmjs.com/package/bcryptjs)** - Password hashing
- Custom rate limiting middleware

---

## 📁 Project Structure

```
veo-studio/
├── app/
│   ├── api/
│   │   ├── auth/           # Authentication endpoints
│   │   ├── generate-video/ # Video generation API
│   │   └── rate-limit/     # Rate limit status
│   ├── login/              # Login page
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main application
│   └── globals.css         # Global styles
├── components/
│   ├── ApiKeyDialog.tsx
│   ├── icons.tsx
│   ├── LoadingIndicator.tsx
│   ├── PromptForm.tsx
│   ├── RateLimitIndicator.tsx
│   └── VideoResult.tsx
├── lib/
│   ├── auth.ts             # Authentication utilities
│   ├── rateLimit.ts        # Rate limiting logic
│   └── geminiService.server.ts  # Server-side video generation
├── services/
│   └── geminiService.ts    # Client-side API calls
├── types.ts                # TypeScript definitions
├── middleware.ts           # Route protection
└── .env.local             # Environment variables (create from .env.example)
```

---

## 🔒 Security Features

### Authentication Flow
```
1. User logs in → JWT token created
2. Token stored in HTTP-only cookie
3. Middleware validates token on each request
4. Protected routes redirect to login if unauthorized
```

### Rate Limiting
- **10 video generations per hour** per user
- Automatic quota reset every hour
- Rate limit headers in API responses
- User-friendly error messages

### API Key Protection
- Gemini API key stored server-side only
- Never exposed to client
- All video generation happens through secure API routes

---

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import to [Vercel](https://vercel.com)
3. Add environment variables:
   - `GEMINI_API_KEY`
   - `JWT_SECRET`
   - `AUTH_USERNAME`
   - `AUTH_PASSWORD`
4. Deploy!

### Other Platforms

Build for production:
```bash
pnpm build
pnpm start
```

Ensure your platform supports:
- Node.js 18+
- Environment variables
- Server-side rendering

---

## ⚙️ Configuration

### Rate Limits

Edit `lib/rateLimit.ts`:
```typescript
const RATE_LIMIT_WINDOW = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS_PER_WINDOW = 10;       // 10 requests
```

### Authentication

Update credentials in `.env.local`:
```env
AUTH_USERNAME=your_username
AUTH_PASSWORD=your_password
```

### Video Settings

Default settings in `types.ts`:
- Models: Veo 3.1 Fast, Veo 3.1
- Aspect Ratios: 16:9, 9:16
- Resolutions: 720p, 1080p

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the Apache License 2.0 - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Google Gemini AI** - For the amazing Veo 3.1 video generation model
- **Next.js Team** - For the fantastic framework
- **Vercel** - For hosting and deployment platform

---

## 📧 Contact

**Prashant Patil** - [@PrashantPatil10178](https://github.com/PrashantPatil10178)

Project Link: [https://github.com/PrashantPatil10178/veo-3.1](https://github.com/PrashantPatil10178/veo-3.1)

---

<div align="center">

Made with ❤️ using Next.js and Google Gemini AI

⭐ Star this repo if you find it helpful!

</div>
