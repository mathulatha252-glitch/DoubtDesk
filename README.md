# DoubtDesk – Student Doubt Sharing Platform

DoubtDesk is an AI-powered student doubt-sharing platform where students can post their academic questions and receive answers from mentors and other students.

## Features

- **User Authentication:** Secure signup and login using JWT.
- **Post Doubts:** Students can post questions with titles, descriptions, and tags.
- **Similar Doubts:** Find related doubts before posting a new question.
- **AI Suggestions:** Gemini AI suggests relevant tags and a short answer.
- **Answers:** Students and mentors can answer posted doubts.
- **Upvotes:** Users can upvote helpful answers.
- **Accepted Answers:** Doubt owners can mark the best answer as accepted.
- **Edit and Delete:** Users can manage their doubts and answers.
- **AI Chatbot:** Get assistance through the integrated AI chatbot.
- **Search:** Search and filter doubts.
- **Multilingual Support:** Supports English, Tamil, Hindi, Malayalam, French, and German.

## Tech Stack

### Frontend
- React.js
- Vite
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)

### AI Integration
- Google Gemini API
- AI-generated tags and suggested answers
- Similar doubt detection
### AI Workflow

1. When a student enters a doubt, the title and description are sent to the backend.
2. Gemini Embedding converts the doubt into numerical vectors.
3. The system compares the new doubt with existing doubts using cosine similarity.
4. The top 3 similar doubts are displayed when relevant matches are found.
5. Gemini AI generates 3 relevant tags and a short suggested answer.
6. The AI-generated content is saved and displayed as an AI suggestion.

## Live Demo

- **Frontend:** https://doubtdesk-frontend.onrender.com
- **Backend:** https://doubtdesk-0hw5.onrender.com

## GitHub Repository

https://github.com/mathulatha252-glitch/DoubtDesk.git

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/mathulatha252-glitch/DoubtDesk.git
cd DoubtDesk
```

### 2. Install Backend Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root folder.

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Replace the example values with your own credentials. Do not upload your `.env` file to GitHub.

### 4. Start the Backend

```bash
npm run dev
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Project Purpose

The main goal of DoubtDesk is to create a collaborative learning environment where students can ask questions, share knowledge, and receive support with the help of AI.

## Screenshots

### 1. About DoubtDesk
![About DoubtDesk](screenshots/about%20doubt%20desk.PNG)

### 2. Ask a New Doubt
![Ask a New Doubt](screenshots/ask%20a%20new%20doubt.PNG)

### 3. Dashboard
![Dashboard](screenshots/dashboard.PNG)

### 4. Explore Doubts
![Explore Doubts](screenshots/explore%20doubt.PNG)

### 5. Login
![Login](screenshots/login.png)

### 6. Settings
![Settings](screenshots/settings.PNG)

### 7. Signup
![Signup](screenshots/signup.png)

### 8. Similar Doubt Display
![Similar Doubt Display](screenshots/similar%20doubts%20display.PNG)

## Demo Video

[Add your 2-minute project demo video link here]

## Developed By

Student Project – DoubtDesk