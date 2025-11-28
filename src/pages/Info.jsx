import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, BookOpen, Users, Briefcase } from 'lucide-react';
import Navbar from '../components/NavBar';

const Info = () => {
  const faqs = [
    {
      question: 'What is UniMatch?',
      answer: 'UniMatch is a platform that connects students with universities and companies to find internships, research opportunities, and graduate jobs.',
    },
    {
      question: 'How do I create an account?',
      answer: 'Click the "Signup" button on the home page, select your role (Student, University, or Company), and fill in your details.',
    },
    {
      question: 'How do I apply for an opportunity?',
      answer: 'Once logged in as a student, browse opportunities, click "View" on an opportunity, and submit your application with a cover letter.',
    },
    {
      question: 'How do I post an opportunity?',
      answer: 'Log in as a University or Company, go to your Portal, and click "Post New Research Opportunity" or "Post Job/Internship". Fill in the details and submit.',
    },
    {
      question: 'Can I withdraw my application?',
      answer: 'Yes, you can withdraw your application from the Student Portal under "My Applications".',
    },
    {
      question: 'How do I update my profile?',
      answer: 'Click "Profile" in the navigation bar after logging in, update your information, and click "Save Changes".',
    },
    {
      question: 'Is there a cost to use UniMatch?',
      answer: 'No, UniMatch is completely free for students, universities, and companies.',
    },
    {
      question: 'How do I contact support?',
      answer: 'Visit the Contact page to send us a message or email us directly at support@unimatch.com.',
    },
  ];

  return (
    <>
      <Navbar />

      <div className="min-vh-100 bg-light pt-4">
        <div className="container py-3">
          <Link
            to="/"
            className="btn btn-link text-danger p-0 text-decoration-none d-flex align-items-center gap-1"
          >
            Back to Home
          </Link>
        </div>

        {/* HERO */}
        <section className="container py-5 text-center">
          <div className="d-flex justify-content-center mb-3">
            <HelpCircle size={48} className="text-danger" />
          </div>
          <h1 className="display-4 fw-bold text-dark mb-4">Help & FAQs</h1>
          <p className="lead text-muted col-lg-8 mx-auto mb-5">
            Find answers to common questions about UniMatch and how to make the most of our platform.
          </p>
        </section>

        {/* GUIDES */}
        <section className="bg-white py-5">
          <div className="container">
            <h2 className="h4 fw-bold text-center text-dark mb-5">Getting Started Guides</h2>
            <div className="row g-4">
              <div className="col-md-6">
                <div className="d-flex gap-3 align-items-start p-4 rounded bg-light h-100">
                  <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-white shadow-sm text-danger flex-shrink-0" style={{ width: 48, height: 48 }}>
                    <Users size={24} />
                  </div>
                  <div>
                    <h5 className="fw-bold text-dark">For Students</h5>
                    <p className="text-muted small mb-0">Browse opportunities, apply to internships and jobs, track your applications, and build your career profile.</p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex gap-3 align-items-start p-4 rounded bg-light h-100">
                  <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-white shadow-sm text-danger flex-shrink-0" style={{ width: 48, height: 48 }}>
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h5 className="fw-bold text-dark">For Universities</h5>
                    <p className="text-muted small mb-0">Post research opportunities, view applications, manage candidates, and set recruitment preferences.</p>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex gap-3 align-items-start p-4 rounded bg-light h-100">
                  <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-white shadow-sm text-danger flex-shrink-0" style={{ width: 48, height: 48 }}>
                    <Briefcase size={24} />
                  </div>
                  <div>
                    <h5 className="fw-bold text-dark">For Companies</h5>
                    <p className="text-muted small mb-0">Post jobs and internships, review student profiles, invite candidates, and hire top talent.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="container py-5">
          <h2 className="h4 fw-bold text-center text-dark mb-5">Frequently Asked Questions</h2>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="accordion" id="faqAccordion">
                {faqs.map((faq, i) => (
                  <div key={i} className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button collapsed"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#faq${i}`}
                      >
                        {faq.question}
                      </button>
                    </h2>
                    <div
                      id={`faq${i}`}
                      className="accordion-collapse collapse"
                      data-bs-parent="#faqAccordion"
                    >
                      <div className="accordion-body">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-danger-light py-5">
          <div className="container text-center">
            <h3 className="h4 fw-bold text-dark mb-3">Still Have Questions?</h3>
            <p className="text-muted mb-4">Can't find what you're looking for? Reach out to our support team.</p>
            <Link to="/contact" className="btn btn-danger px-5">
              Contact Us
            </Link>
          </div>
        </section>
      </div>
    </>
  );
};

export default Info;
