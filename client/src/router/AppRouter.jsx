import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import Home from '../pages/Home/Home';
import About from '../pages/About/About';
import Courses from '../pages/Courses/Courses';
import CourseDetails from '../pages/CourseDetails/CourseDetails';
import Guides from '../pages/Guides/Guides';
import GuideDetails from '../pages/GuideDetails/GuideDetails';
import News from '../pages/News/News';
import NewsDetails from '../pages/NewsDetails/NewsDetails';
import Events from '../pages/Events/Events';
import EventDetails from '../pages/EventDetails/EventDetails';
import Contact from '../pages/Contact/Contact';
import NotFound from '../pages/NotFound/NotFound';

import { AuthProvider } from '../admin/context/AuthContext';
import ProtectedRoute from '../admin/components/ProtectedRoute';
import AdminLayout from '../admin/components/AdminLayout';
import Login from '../admin/pages/Login/Login';
import Dashboard from '../admin/pages/Dashboard/Dashboard';
import Messages from '../admin/pages/Messages/Messages';
import CoursesAdmin from '../admin/pages/CoursesAdmin/CoursesAdmin';
import CourseForm from '../admin/pages/CoursesAdmin/CourseForm';
import NewsAdmin from '../admin/pages/NewsAdmin/NewsAdmin';
import NewsForm from '../admin/pages/NewsAdmin/NewsForm';
import EventsAdmin from '../admin/pages/EventsAdmin/EventsAdmin';
import EventForm from '../admin/pages/EventsAdmin/EventForm';
import TeamAdmin from '../admin/pages/TeamAdmin/TeamAdmin';
import TeamForm from '../admin/pages/TeamAdmin/TeamForm';
import SocialAdmin from '../admin/pages/SocialAdmin/SocialAdmin';
import Settings from '../admin/pages/Settings/Settings';
import GuidesAdmin from '../admin/pages/GuidesAdmin/GuidesAdmin';
import GuideForm from '../admin/pages/GuidesAdmin/GuideForm';

function AppRouter() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:slug" element={<CourseDetails />} />
            <Route path="/guides" element={<Guides />} />
            <Route path="/guides/:slug" element={<GuideDetails />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:slug" element={<NewsDetails />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:slug" element={<EventDetails />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>

          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="messages" element={<Messages />} />

              <Route path="courses" element={<CoursesAdmin />} />
              <Route path="courses/new" element={<CourseForm />} />
              <Route path="courses/:id/edit" element={<CourseForm />} />

              <Route path="guides" element={<GuidesAdmin />} />
              <Route path="guides/new" element={<GuideForm />} />
              <Route path="guides/:id/edit" element={<GuideForm />} />

              <Route path="news" element={<NewsAdmin />} />
              <Route path="news/new" element={<NewsForm />} />
              <Route path="news/:id/edit" element={<NewsForm />} />

              <Route path="events" element={<EventsAdmin />} />
              <Route path="events/new" element={<EventForm />} />
              <Route path="events/:id/edit" element={<EventForm />} />

              <Route path="team" element={<TeamAdmin />} />
              <Route path="team/new" element={<TeamForm />} />
              <Route path="team/:id/edit" element={<TeamForm />} />

              <Route path="social" element={<SocialAdmin />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default AppRouter;
