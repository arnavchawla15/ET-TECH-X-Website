import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import Features from "./components/Features";
import About from "./components/About";
import Faq from "./components/Faq";
import Conference from "./components/Conference";
import WhyVisit from "./components/WhyVisit";
import WhyExhibit from "./components/WhyExhibit";
import Blog from "./components/Blog";
import Glimpse from "./components/Glimpse";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ContactUs from "./components/ContactUs";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <Home />
          <Footer />
        </>
      ),
    },
    {
      path: "/about",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <About/>
          <Footer />
        </>
      ),
    },
    {
      path: "/conference",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <Conference/>
          <Footer />
        </>
      ),
    },
    {
      path: "/why-visit",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <WhyVisit/>
          <Footer />
        </>
      ),
    },
    {
      path: "/why-exhibit",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <WhyExhibit/>
          <Footer />
        </>
      ),
    },
    {
      path: "/blog",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <Blog/>
          <Footer />
        </>
      ),
    },
    {
      path: "/glimpse",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <Glimpse/>
          <Footer />
        </>
      ),
    },
    {
      path: "/features",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <Features />
          <Footer />
        </>
      ),
    },
    {
      path: "/faq",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <Faq/>
          <Footer />
        </>
      ),
    },
    {
      path: "/contact",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <ContactUs />
          <Footer />
        </>
      ),
    },
    // Placeholder routes for additional pages
    {
      path: "/visitor-registration",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <div className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Visitor Registration</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Registration form coming soon...</p>
            </div>
          </div>
          <Footer />
        </>
      ),
    },
    {
      path: "/book-stall",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <div className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Book A Stall</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Booking form coming soon...</p>
            </div>
          </div>
          <Footer />
        </>
      ),
    },
    {
      path: "/school-nomination",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <div className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">School Nomination</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Nomination form coming soon...</p>
            </div>
          </div>
          <Footer />
        </>
      ),
    },
    // Add more placeholder routes as needed
    {
      path: "/workshops",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <div className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Workshops</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Workshop details coming soon...</p>
            </div>
          </div>
          <Footer />
        </>
      ),
    },
    {
      path: "/exhibition",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <div className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Exhibition</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Exhibition details coming soon...</p>
            </div>
          </div>
          <Footer />
        </>
      ),
    },
    {
      path: "/awards",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <div className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Awards</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Awards information coming soon...</p>
            </div>
          </div>
          <Footer />
        </>
      ),
    },
    {
      path: "/speakers",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <div className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Speakers</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Speaker lineup coming soon...</p>
            </div>
          </div>
          <Footer />
        </>
      ),
    },
    {
      path: "/delegates",
      element: (
        <>
          <ScrollToTop/>
          <Header />
          <div className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Visitors/Delegates</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">Delegate information coming soon...</p>
            </div>
          </div>
          <Footer />
        </>
      ),
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
