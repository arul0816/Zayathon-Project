// client/src/pages/DynamicCourse.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import LoadingSpinner from "../components/LoadingSpinner";
import { BACKENDURL } from "../Config/Config.js";
import "./DynamicCourse.css";

const DynamicCourse = () => {
  const { courseSlug } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    fetchCourseDetails();
  }, [courseSlug]);

  const fetchCourseDetails = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${BACKENDURL}/api/courses/slug/${courseSlug}`,
        { withCredentials: true }
      );

      if (response.data.success && response.data.data) {
        setCourse(response.data.data);
      } else {
        setError("Course not found");
      }
    } catch (err) {
      console.error("Error fetching course:", err);
      setError("Failed to load course details");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading course details..." />;
  }

  if (error || !course) {
    return (
      <div className="dynamic-course-error">
        <div className="error-container">
          <h2>{error || "Course not found"}</h2>
          <button onClick={() => navigate(-1)} className="back-button">
            ← Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dynamic-course-container">
      {/* Back Button */}
      <button onClick={() => navigate(-1)} className="back-button-top">
        ← Back to Courses
      </button>

      {/* Hero Section */}
      <div className="course-hero">
        <div className="hero-content">
          <h1 className="course-title">{course.name || course.title}</h1>
          <p className="course-subtitle">{course.category || "Professional Course"}</p>
          <div className="course-meta">
            {course.duration && (
              <span className="meta-item">⏱️ {course.duration}</span>
            )}
            {course.level && <span className="meta-item">📊 {course.level}</span>}
            {course.fees && (
              <span className="meta-item">💰 ₹{course.fees}</span>
            )}
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="course-tabs">
        <button
          className={`tab ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>
        <button
          className={`tab ${activeTab === "eligibility" ? "active" : ""}`}
          onClick={() => setActiveTab("eligibility")}
        >
          Eligibility
        </button>
        <button
          className={`tab ${activeTab === "curriculum" ? "active" : ""}`}
          onClick={() => setActiveTab("curriculum")}
        >
          Curriculum
        </button>
        <button
          className={`tab ${activeTab === "careers" ? "active" : ""}`}
          onClick={() => setActiveTab("careers")}
        >
          Career Path
        </button>
      </div>

      {/* Content Sections */}
      <div className="course-content">
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="tab-content">
            <div className="content-section">
              <h2>Course Description</h2>
              <p>
                {course.description ||
                  course.overview ||
                  "This is a comprehensive professional course designed to equip students with practical skills and theoretical knowledge required for success in the field."}
              </p>
            </div>

            {course.highlights && (
              <div className="content-section">
                <h2>Key Highlights</h2>
                <ul className="highlights-list">
                  {Array.isArray(course.highlights) ? (
                    course.highlights.map((highlight, idx) => (
                      <li key={idx}>✓ {highlight}</li>
                    ))
                  ) : (
                    <li>✓ Industry-recognized certification</li>
                  )}
                </ul>
              </div>
            )}

            {course.skills && (
              <div className="content-section">
                <h2>Skills You'll Gain</h2>
                <div className="skills-grid">
                  {Array.isArray(course.skills) ? (
                    course.skills.map((skill, idx) => (
                      <span key={idx} className="skill-badge">
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="skill-badge">Professional Skills</span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Eligibility Tab */}
        {activeTab === "eligibility" && (
          <div className="tab-content">
            <div className="content-section">
              <h2>Eligibility Criteria</h2>
              <p>
                {course.eligibility ||
                  "10th pass / 12th pass / Bachelor's degree (depending on the course level)"}
              </p>
            </div>

            <div className="content-section">
              <h2>Admission Requirements</h2>
              <ul className="requirements-list">
                <li>Minimum qualifying marks as per regulations</li>
                <li>Valid identification document</li>
                <li>Academic transcripts</li>
                {course.entrance_exam && (
                  <li>Clear {course.entrance_exam} if applicable</li>
                )}
              </ul>
            </div>

            {course.fees && (
              <div className="content-section">
                <h2>Fee Structure</h2>
                <div className="fee-info">
                  <span className="fee-label">Total Course Fee:</span>
                  <span className="fee-amount">₹{course.fees}</span>
                </div>
                <p className="fee-note">
                  *Fee may vary based on institution and scholarship availability
                </p>
              </div>
            )}
          </div>
        )}

        {/* Curriculum Tab */}
        {activeTab === "curriculum" && (
          <div className="tab-content">
            <div className="content-section">
              <h2>Course Curriculum</h2>
              <p>
                {course.curriculum ||
                  "This course covers comprehensive curriculum combining theoretical knowledge and practical skills."}
              </p>
            </div>

            {course.modules ? (
              <div className="content-section">
                <h2>Modules</h2>
                <div className="modules-list">
                  {Array.isArray(course.modules) ? (
                    course.modules.map((module, idx) => (
                      <div key={idx} className="module-item">
                        <h4>Module {idx + 1}: {module.name || module}</h4>
                        {module.duration && (
                          <p className="module-duration">Duration: {module.duration}</p>
                        )}
                      </div>
                    ))
                  ) : (
                    <p>Detailed curriculum available upon enrollment</p>
                  )}
                </div>
              </div>
            ) : (
              <div className="content-section">
                <h2>Subject Areas Covered</h2>
                <ul className="subject-list">
                  <li>Core concepts and fundamentals</li>
                  <li>Practical laboratory work</li>
                  <li>Project-based learning</li>
                  <li>Industry exposure</li>
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Career Path Tab */}
        {activeTab === "careers" && (
          <div className="tab-content">
            <div className="content-section">
              <h2>Career Opportunities</h2>
              <p>
                {course.career_prospects ||
                  "Graduates of this program have excellent career prospects in various sectors with opportunities for growth and development."}
              </p>
            </div>

            {course.job_roles ? (
              <div className="content-section">
                <h2>Potential Job Roles</h2>
                <div className="jobs-grid">
                  {Array.isArray(course.job_roles) ? (
                    course.job_roles.map((job, idx) => (
                      <div key={idx} className="job-card">
                        <h4>{job}</h4>
                      </div>
                    ))
                  ) : (
                    <p>Multiple career paths available</p>
                  )}
                </div>
              </div>
            ) : (
              <div className="content-section">
                <h2>Job Sectors</h2>
                <ul className="sectors-list">
                  <li>👔 Corporate & Industry</li>
                  <li>🏛️ Government Organizations</li>
                  <li>🚀 Startups & Entrepreneurship</li>
                  <li>🎓 Research & Academia</li>
                </ul>
              </div>
            )}

            {course.average_salary && (
              <div className="content-section salary-section">
                <h2>Average Salary</h2>
                <div className="salary-info">
                  <h3>₹{course.average_salary} per annum</h3>
                  <p className="salary-note">*Based on industry data | Varies by specialization</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Colleges Offering This Course */}
      {course.colleges && course.colleges.length > 0 && (
        <div className="colleges-section">
          <h2>Colleges Offering This Course</h2>
          <div className="colleges-grid">
            {course.colleges.map((college, idx) => (
              <div key={idx} className="college-card">
                <h4>{college.name || college}</h4>
                {college.location && <p>📍 {college.location}</p>}
                {college.fees && <p>💰 ₹{college.fees}</p>}
                {college.entrance_exam && <p>📝 {college.entrance_exam}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Call to Action */}
      <div className="cta-section">
        <h2>Ready to Start?</h2>
        <p>Get more information about this course or explore similar programs</p>
        <div className="cta-buttons">
          <button className="btn btn-primary" onClick={() => navigate("/courses")}>
            Explore All Courses
          </button>
          <button className="btn btn-secondary" onClick={() => navigate("/gemini-chat")}>
            Ask AI Chatbot
          </button>
        </div>
      </div>
    </div>
  );
};

export default DynamicCourse;
