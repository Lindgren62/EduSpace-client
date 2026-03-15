import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { HomePage } from "./routes/HomePage";
import { TopicsPage } from "./routes/TopicsPage";
import { TopicPage } from "./routes/TopicPage";
import { LessonPage } from "./routes/LessonPage";
import { LessonProgressProvider } from "./context/lessonProgressContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <LessonProgressProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="/topics" element={<TopicsPage />} />
            <Route path="/topics/:topicSlug" element={<TopicPage />} />
            <Route
              path="/topics/:topicSlug/lessons/:lessonId"
              element={<LessonPage />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </LessonProgressProvider>
  </React.StrictMode>
);

