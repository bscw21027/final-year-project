# 🛍️ Nexsell — Modern E-Commerce Store

> **Nexsell** is a full-stack e-commerce marketplace built as a **Final Year Project** using **Next.js 14**.  
> It focuses on a fast, accessible, and modern shopping experience with modular components, advanced search, brand & category browsing, and a production-ready structure.

---

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)]()
[![Next.js](https://img.shields.io/badge/Framework-Next.js-000000?logo=nextdotjs)]()
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel)]()

---

## 🚀 Features

- ✅ Responsive and clean UI with **Tailwind** & **Shadcn/UI**
- 🖼️ Hero carousel with **Embla autoplay**
- 🛍️ Shop by Category (Shoes, Electronics, Clothes, Sports, Beauty, Furniture)
- 🧠 Advanced Search & Filters (keyword, price, brand) using Elastic Search
- 🧾 Detailed product pages with add-to-cart system
- 🔐 Authentication with **Clerk**
- 💳 Payments with **Stripe**
- 🤖 AI Chatbot — built using **OpenAI API**
- ⚙️ Backend APIs for products, users, and orders
- 🌐 Fully deployed on **Vercel**

---

## 🌐 Demo

> The Project is deployed on this link.  
Live website: [https://nexsell.vercel.app](https://fypmarket.vercel.app/)

---

## ⚙️ Getting Started

Follow these steps to set up the project locally:

### 1️⃣ Clone & Install

```bash
git clone [https://github.com/yourusername/nexsell.git](https://github.com/bscw21027/final-year-project.git)
cd final-year-project
npm install
# or
yarn install
```

---

## 🧩 Environment Variables (`.env.local`)

Before running the project, create a `.env.local` file in the root directory.  
This file stores all the sensitive keys and configuration values required by **Nexsell**.

### Example `.env.local`

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=''
CLERK_SECRET_KEY=''
NEXT_PUBLIC_CLERK_SIGN_IN_URL='/sign-in'
NEXT_PUBLIC_CLERK_SIGN_UP_URL='/sign-up'

DATABASE_URL=""
CLERK_WEBHOOK_SECRET=''
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL="/"
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL="/"

NEXT_PUBLIC_ELASTICSEARCH_NODE=''
NEXT_PUBLIC_ELASTICSEARCH_USERNAME=''
NEXT_PUBLIC_ELASTICSEARCH_PASSWORD=''


UPLOADTHING_TOKEN=''
OPENAI_API_KEY=''

STRIPE_SECRET_KEY=''
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=''

NEXT_PUBLIC_RESEND_API_KEY=''
```

---

## 👨‍💻 Authors

**Nexsell** was developed as a **Final Year Project** by:

| Name | Email | University Roll No. |
|------|--------|----------------------|
| **Zohaib Khalid** | bsce21027@itu.edu.pk | BSCE21027 |
| **Awwab Samad** | bsce21002@itu.edu.pk | BSCE21002 |
| **Abu Bakr Saif** | bsce21017@itu.edu.pk | BSCE21017 |

> Department of Computer Engineering,  
> **Information Technology University (ITU), Lahore**

---

_— The Nexsell Team_
