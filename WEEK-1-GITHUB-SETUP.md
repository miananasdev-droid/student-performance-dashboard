# Week 1 — GitHub Setup for Muhammad Anas

Goal by the end of Week 1:
- [ ] New GitHub account created
- [ ] Profile photo, bio and location set
- [ ] Profile README published
- [ ] Repo `student-performance-dashboard` created
- [ ] Next.js + Tailwind app running locally
- [ ] First commit pushed to GitHub

---

## Part 1 — Create the account (15 minutes)

1. Go to github.com → Sign up
2. Try usernames in this order until one is free:
   1. `muhammadanas-dev`
   2. `anas-builds`
   3. `muhammadanas-web`
   4. `anasfullstack`
3. Verify your email, then turn on two-factor authentication:
   Settings → Password and security → Two-factor authentication

### Profile settings (copy exactly)

- **Profile photo:** same clear photo as LinkedIn
- **Bio:** `Full-Stack Web Developer | React • Next.js • Node.js • Python • SQL | BSc Data Science @ TU Chemnitz '27 🇩🇪`
- **Location:** `Faisalabad → Chemnitz 🇩🇪`
- **Website:** leave blank for now (add Vercel link in Week 2)
- **Company:** leave blank

---

## Part 2 — Profile README (20 minutes)

1. Click **+ → New repository**
2. Repository name: your exact username again (e.g. `muhammadanas-dev`)
   GitHub will show: "A special repository — your README will show on your profile"
3. Public → Create repository
4. Click the pencil icon on README.md, delete everything, paste the template below

```markdown
# Hi, I'm Muhammad Anas 👋

### Full-Stack Web Developer — React · Next.js · Node.js · Python · SQL

I'm a self-taught web developer from Faisalabad, Pakistan, moving to Germany to start my **BSc in Foundations in Data Science at TU Chemnitz (April 2027)**.

I build modern, responsive web apps with React and Next.js, and I combine web development with data — Python and SQL for analysis behind the interface.

## 🚀 Currently building

**Student Performance Dashboard** — Next.js + Tailwind CSS + Python + SQL
A dashboard with charts showing student grades, attendance and subject performance.

## 🛠️ Tech stack

- **Frontend:** HTML5, CSS3, JavaScript, React, Next.js, Tailwind CSS
- **Backend & Data:** Node.js, Python, SQL
- **Tools:** Git, GitHub, VS Code

## 🎯 Goal

Seeking a **Werkstudent / Internship (Praktikum)** in web development in Germany **from April 2027**.

## 🌍 Languages

- English — IELTS 6.5 (B2)
- German — A1, currently learning

## 📫 Connect with me

- LinkedIn: [add your LinkedIn link]

📍 Faisalabad, Pakistan → Chemnitz, Germany (April 2027)
```

5. Commit changes → Commit directly to main → Commit

---

## Part 3 — Create the project repo (5 minutes)

1. **+ → New repository**
2. Name: `student-performance-dashboard`
3. Description: `Full-stack dashboard with Next.js, Tailwind, Python and SQL — grades, attendance and charts`
4. Public
5. **Do NOT tick "Add a README" or ".gitignore"** — you will push your local app first, this avoids conflicts
6. Create repository

---

## Part 4 — Scaffold the Next.js app on your PC (20 minutes)

You need: Node.js LTS (nodejs.org), Git (git-scm.com), VS Code.

Open PowerShell, make an empty folder and go inside it:

    mkdir student-performance-dashboard
    cd student-performance-dashboard

Create the app (choose the answers below when asked):

    npx create-next-app@latest .

- TypeScript? **No** (start with JavaScript)
- ESLint? **Yes**
- Tailwind CSS? **Yes**
- `src/` directory? **No**
- App Router? **Yes**
- Turbopack? **Yes** (if asked)
- Import alias? **Yes / `@/*`**

Run it and check http://localhost:3000 :

    npm run dev

Stop it with Ctrl+C.

---

## Part 5 — Push to GitHub (10 minutes)

In the project folder (PowerShell):

    git init
    git add .
    git commit -m "chore: scaffold Next.js app with Tailwind CSS"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/student-performance-dashboard.git
    git push -u origin main

Replace `YOUR-USERNAME` with your real GitHub username from Part 1.
When GitHub asks to sign in, sign in in the browser window that opens.

First project README also needs (add in Week 2):
- What the project does + screenshot
- Tech stack list
- Live link (Vercel)
- How to run locally: `npm install` then `npm run dev`

---

## ✅ Week 1 done when

- [ ] github.com/YOUR-USERNAME loads with photo, bio and profile README
- [ ] Repo `student-performance-dashboard` shows your first commit
- [ ] `npm run dev` works on your PC and http://localhost:3000 opens

Reply with your GitHub username once done, then we start Week 2 (dashboard UI).
