// App.jsx - Fixed version
import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppContext } from './context/AppContext';
import ScrollToTop from "./components/ScrollToTop";
import LoadingSpinner from "./components/LoadingSpinner";
import StudentAnalytics from "./components/StudentAnalytics";
import Home from './pages/Home';
import Login from './pages/Login';
import EmailVerify from './pages/EmailVerify';
import ResetPassword from './pages/ResetPassword';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import { ToastContainer } from 'react-toastify';
// import ChatMessages from "../components/chat/ChatMessages";
// import ChatInput from "../components/chat/ChatInput";

// Import core pages
import After12th from './pages/After12th/After12th';
import AllCourses from './pages/AllCourses';
import Colleges from './pages/Colleges';
import Exams from './pages/Exams';
import ScopedSectors from './pages/ScopedSectors';
import EntranceExams from './pages/EntranceExams';
import CCPM from './pages/CCPM';
import GovernmentColleges from './pages/GovernmentColleges';
import ResourceHub from './pages/ResourceHub';
import CollegeCategoriesPage from "./pages/CollegeCategoriesPage";

import Careers from "./pages/Careers";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";

// After10th imports
import After10th from "./pages/After10th/After10th";
import Entrance from "./pages/After10th/Entrance";
import Scholarship from "./pages/After10th/Scholarship";
import Diploma from "./pages/After10th/Courses/Diploma/Diploma";

// After12th imports
import Entrance12 from './pages/After12th/Entrance';
import Scholarship12 from './pages/After12th/Scholar';
import Cutoff12 from './pages/After12th/Cutoff';

// Dynamic course detail page
import DynamicCourse from './pages/DynamicCourse';

// AI Pages (NEW - replaces old AI pages)
import Chat from './pages/AI/Chat';
import Aptitude from './pages/AI/Aptitude';
import AptitudeResults from './pages/AI/AptitudeResults';
import GeminiChat from './pages/GeminiChat';
import DeepResearch from './pages/DeepResearch';

const App = () => {
  // ✅ Extract authentication state from AppContext
  const { loading, isLoggedIn, userData } = useContext(AppContext);

  // Show loading spinner while checking authentication
  if (loading) {
    return <LoadingSpinner message="Initializing EduAdvisor..." />;
  }

  return (
    <>
      <ScrollToTop />
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/email-verify" element={<EmailVerify />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route path="/dashboard" element={<Dashboard />} />

        {/* Core Pages */}
        <Route path="/after-12th" element={<After12th />} />
        <Route path="/courses" element={<AllCourses />} />
        <Route path="/colleges" element={<Colleges />} />
        <Route path="/exams" element={<Exams />} />
        <Route path="/scoped-sectors" element={<ScopedSectors />} />
        <Route path="/entrance" element={<EntranceExams />} />
        <Route path="/course-career-mapping" element={<CCPM />} />
        <Route path="/nearby-gov-college" element={<GovernmentColleges />} />
        <Route path="/resource-hub" element={<ResourceHub />} />
        <Route path="/college-categories" element={<CollegeCategoriesPage />} />


         {/* <Route path="/after-10th" element={<Careers entry="10th" />} /> */}
        <Route path="/after-12th" element={<Careers entry="12th" />} />
        <Route path="/courses/:careerId" element={<Courses />} />
        <Route path="/course/:id" element={<CourseDetails />} />

        {/* After 10th - Category & Entrance Pages */}
        <Route path="/after-10th" element={<After10th />} />
        <Route path="/after10th/entrance" element={<Entrance />} />
        <Route path="/after10th/scholarship" element={<Scholarship />} />
        <Route path="/after10th/diploma" element={<Diploma />} />

        {/* Dynamic Course Pages - Slug-based */}
        <Route path="/course/:courseSlug" element={<DynamicCourse />} />

        {/* After 12th - Category & Entrance Pages */}
        <Route path="/after12th/scholarship12" element={<Scholarship12 />} />
        <Route path="/after12th/entrance12" element={<Entrance12 />} />
        <Route path="/after12th/cutoff12" element={<Cutoff12 />} />

        {/* ✅ NEW AI Routes */}
        <Route path="/ai/chat" element={<Chat isLoggedIn={isLoggedIn} userData={userData} />} />
        <Route path="/ai/aptitude" element={<Aptitude isLoggedIn={isLoggedIn} userData={userData} />} />
        <Route path="/aptitude-results" element={<AptitudeResults />} />

        <Route path="/gemini-chat" element={<GeminiChat />} />
        <Route path="/deep-research" element={<DeepResearch />} />
        {/* Redirect old routes to new ones */}
        <Route path="/ai-chat" element={<Navigate to="/ai/chat" replace />} />
        <Route path="/ai-career-test" element={<Navigate to="/ai/aptitude" replace />} />
        <Route path="/career-ai" element={<Navigate to="/ai/aptitude" replace />} />
        
        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

export default App;