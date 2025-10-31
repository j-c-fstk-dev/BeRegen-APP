# BeRegen: Regenerate Your Life, Regenerate the Planet

BeRegen is a modern web application designed to be the core operational hub of a regenerative lifestyle ecosystem. It functions as a sophisticated task and habit manager, uniquely powered by an empathetic AI to guide and support users in their journey toward personal, social, and environmental well-being.

The platform is built with a focus on user experience, gamification, and actionable insights, helping users to not only track their goals but to understand their impact and stay motivated.

![BeRegen Dashboard](https://i.imgur.com/example.png) *(placeholder for a screenshot of the app)*

## ✨ Features

-   **Advanced Task Management**:
    -   Create, edit, and delete tasks with titles, detailed descriptions, priorities, due dates, and tags.
    -   Intuitive, "WhatsApp-style" interface for quick task creation.
    -   Organize tasks in workspaces with 'To Do', 'In Progress', and 'Done' statuses.
    -   Switch between a compact **List View** and a visual **Grid View**.
    -   Powerful search functionality to filter tasks by title or tags.

-   **Intelligent Habit Tracking**:
    -   Track daily habits across three core categories: **Environmental**, **Social**, and **Personal**.
    -   Automatic streak calculation to gamify consistency and motivate progress.
    -   Habits are linked to daily tasks, providing clear, actionable steps.

-   **Gamified Life Garden (Jardim da Vida)**:
    -   A dynamic, visual representation of your progress.
    -   The garden flourishes as you complete tasks and build habits across different life categories.
    -   Unique plants represent different habit categories, creating a personalized garden that reflects your journey.

-   **Empathetic AI Coach**:
    -   **Prioritize Tasks**: Leverages AI to suggest the most impactful order for your daily tasks based on your goals.
    -   **Analyze Habits**: Provides personalized insights into your habit patterns, celebrating successes and offering gentle recommendations.
    -   **Suggest Tasks**: Recommends new, regenerative tasks tailored to your routine and mood.

-   **Robust Authentication**:
    -   Secure sign-up and login with Email & Password.
    -   Seamless one-click sign-in with **Google Authentication**.
    -   Option for **Anonymous Sign-In** for users who wish to try the app first.

-   **Customizable User Experience**:
    -   **Light & Dark Mode**: Full theming support to switch between light and dark modes.
    -   **Mood Slider**: Adjust the app's color accents to match your current energy level—from calm to energetic.
    -   Responsive design for a seamless experience on both desktop and mobile devices.

## 🛠️ Technology Stack

-   **Framework**: [Next.js](https://nextjs.org/) (with App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **UI Library**: [React](https://reactjs.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
-   **Backend & Database**: [Firebase](https://firebase.google.com/) (Authentication, Firestore)
-   **AI & Generative Features**: [Genkit](https://firebase.google.com/docs/genkit)
-   **Form Management**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

## 🚀 Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/en/) (v18 or later recommended)
-   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
-   A [Firebase](https://firebase.google.com/) project.

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/beregen.git
    cd beregen
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Set up Firebase:**
    -   Create a new project in the [Firebase Console](https://console.firebase.google.com/).
    -   Enable **Firestore Database** and **Firebase Authentication** (with Email/Password and Google providers).
    -   Navigate to your Project Settings and copy your Firebase web app configuration.
    -   Add your Firebase config to `src/firebase/config.ts`.
    -   Set up your Firestore security rules by deploying the `firestore.rules` file in the project root.

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

    Open [http://localhost:9002](http://localhost:9002) in your browser to see the application.

## 🔮 Future Implementations

The vision for BeRegen is to become a comprehensive ecosystem for regenerative living. Here are some of the features on our roadmap:

-   **Community & Social Features**:
    -   Create and join groups to share progress and motivate each other.
    -   A global feed to share accomplishments and regenerative actions.
-   **Advanced Gamification**:
    -   Unlock badges and achievements for milestones.
    -   Leaderboards (optional) for friendly competition.
-   **Deeper AI Integration**:
    -   AI-powered goal setting and long-term planning.
    -   AI analysis of resource consumption (e.g., water, energy) based on user input.
-   **Integrations**:
    -   Connect with calendar apps to sync task due dates.
    -   Integrate with health and wellness platforms (e.g., Google Fit, Apple Health) for personal well-being habits.
-   **Resource Library**:
    -   A curated collection of articles, videos, and guides on regenerative living.

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

**BeRegen** - Small habits, big impact. Regenerate your life, regenerate the planet.