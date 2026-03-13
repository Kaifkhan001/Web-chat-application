# ⚡ Buzz — Real-Time Chat Application

**Buzz** is a real-time web chat application built using **Next.js** and **WebSockets**, featuring seamless authentication, live messaging, and an elegant UI powered by TailwindCSS and Framer Motion.  
Users can **sign up**, **log in**, **add contacts by phone number**, and **chat instantly** — all handled securely via **NextAuth** and managed efficiently with **Zustand**.

---

## 🚀 Features

- 🔐 **Authentication:** NextAuth with Google, GitHub, and custom credential login  
- 💬 **Real-time Messaging:** WebSocket-based communication for live chat  
- 🧠 **State Management:** Zustand for lightweight and predictable global state  
- 📱 **Responsive UI:** Fully mobile-friendly layout built with TailwindCSS  
- 📇 **Contact System:** Add users by phone number and chat instantly  
- ⚡ **Optimized Performance:** Serverless backend + Prisma ORM  
- 💾 **Database:** PostgreSQL / MySQL (configurable through Prisma)

---

## 🛠️ Tech Stack

**Frontend:**
- Next.js 15  
- React 19  
- Tailwind CSS 4  
- Framer Motion  
- Zustand  

**Backend:**
- Node.js (WebSocket server)  
- Prisma ORM  
- NextAuth (auth)  
- Axios (HTTP client)  
- BcryptJS (password hashing)


---

## 🧩 Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Kaifkhan001/Web-chat-application.git
cd Web-chat-application


# For frontend
npm install

# Then go to the backend folder
cd chat-server
npm install


# Start backend first
cd chat-server
npm start

# Open a new terminal for frontend
cd ..
npm run dev


http://localhost:3000/


```


Thank you.
