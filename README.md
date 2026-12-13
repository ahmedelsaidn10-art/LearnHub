# LearnHub — Online Course Platform

## Project Overview

LearnHub is a learning platform where visitors browse a course catalog and signed-in learners enroll, track their lessons and keep a favorites list. The front end is a Vite multi-page build with Tailwind CSS; every course, account and progress record comes from a Flask REST API over MySQL.

## Features

- A paginated catalog of 20 courses with search and filters for category, level and price.
- Course pages with the curriculum, learning outcomes and requirements.
- Accounts created with a six-digit code sent by email; the session is a JWT held in an HttpOnly cookie, and state-changing requests carry a CSRF token.
- Enrollment, lesson-by-lesson progress on My Courses, and a per-account favorites list.
- An admin role that can create, edit and delete courses; learners never see the admin routes.
- Light and dark theme, shared header and footer components, and a mobile navigation.

## Technologies Used

| Layer | Technology |
| --- | --- |
| Front end | HTML5, CSS3, JavaScript ES modules, Tailwind CSS 4, Vite 6 |
| Back end | Python, Flask, SQLAlchemy, Flask-Migrate, Flask-JWT-Extended |
| Database | MySQL, TiDB Cloud when hosted |
| Authentication | JWT in an HttpOnly cookie with CSRF protection, email OTP verification |

## Screenshots

![LearnHub home page](https://res.cloudinary.com/dvjdwxxv/image/upload/v1797116218/portfolio/projects/covers/rq1l9rupmjj3coz3bv9y.png)

![LearnHub courses page with search, category, level and price filters](https://res.cloudinary.com/dvjdwxxv/image/upload/v1797116222/portfolio/projects/gallery/xywttscm0s1icd1konns.png)

## Live Demo

- Web app: https://learn-hub-erjp.vercel.app
- API health check: https://learnhub-backend-api.vercel.app/api/health
- Backend repository: [LearnHub-Backend](https://github.com/ahmedelsaidn10-art/LearnHub-Backend)

## Installation and Setup

Prerequisites: Node.js 20 or newer, Python 3.12, and a running MySQL server.

Backend, from the [LearnHub-Backend](https://github.com/ahmedelsaidn10-art/LearnHub-Backend) repository:

```bash
py -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python -m flask --app run db upgrade
python run.py
```

Create the `learnhub_db` database first. The API answers on `http://127.0.0.1:5000/api/health`, and the course catalog and images are seeded by the migrations.

Front end, in this repository:

```bash
npm install
cp .env.example .env
npm run dev
```

Leave `VITE_API_BASE_URL` blank to use the Vite proxy, which forwards `/api` and `/uploads` to `http://127.0.0.1:5000`.

## Project Structure

```
.
├── index.html, courses.html, course-details.html
├── my-courses.html, favorites.html, login.html, register.html
├── js/
│   ├── pages/        one module per page
│   ├── components/   course card, header, footer, auth header, pagination, theme toggle
│   ├── services/     API client, auth, course and learning services
│   └── utils/        navigation, loading state, animations
├── css/              Tailwind entry and compiled output
├── assets/           icons and images
└── vercel.json       rewrites /api and /uploads to the deployed backend
```

## Author

**Ahmed Elsayed** — Full-Stack Web Developer

- Portfolio: https://ahmed-portfolio-alpha-dusky.vercel.app
- GitHub: https://github.com/ahmedelsaidn10-art
