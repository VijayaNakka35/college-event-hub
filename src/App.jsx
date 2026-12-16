import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EventsGrid from './components/EventsGrid';
import UserRegistrations from './components/UserRegistrations';
import CertificatesSection from './components/CertificatesSection';
import GallerySection from './components/GallerySection';
import AdminPanel from './components/AdminPanel';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import EventDetailModal from './components/EventDetailModal';
import AttendanceModal from './components/AttendanceModal';
import { mockEvents as defaultMockEvents } from './data/mockEvents';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
export default function App() {
  const [activeView, setActiveView] = useState('explore'); // 'explore' | 'my-passes' | 'certificates' | 'gallery' | 'admin'
  const [currentUser, setCurrentUser]=useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registeredEvents, setRegisteredEvents] = useState({});
  const [attendanceModalOpen, setAttendanceModalOpen] = useState(false);
  const [eventsList, setEventsList] = useState(defaultMockEvents);
  const [activeCertReg, setActiveCertReg] = useState(null);

  // Load custom events from localStorage & merge with mockEvents
  const loadEvents = () => {
    try {
      const storedCustom = localStorage.getItem('ceh_custom_events');
      const customEvents = storedCustom ? JSON.parse(storedCustom) : [];
      setEventsList([...customEvents, ...defaultMockEvents]);
    } catch (err) {
      console.error('Error loading events:', err);
    }
  };

  const loadRegistrations = () => {
    try {
      const stored = localStorage.getItem('ceh_registrations');
      if (stored) {
        setRegisteredEvents(JSON.parse(stored));
      }
    } catch (err) {
      console.error('Error reading ceh_registrations from localStorage:', err);
    }
  };

  useEffect(() => {
    loadEvents();
    loadRegistrations();
  }, []);
  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    setCurrentUser(user);
  });

  return () => unsubscribe();
}, []);

  // CRUD for Events
  const handleAddEvent = (newEvent) => {
    try {
      const storedCustom = localStorage.getItem('ceh_custom_events');
      const customEvents = storedCustom ? JSON.parse(storedCustom) : [];
      const updated = [newEvent, ...customEvents];
      localStorage.setItem('ceh_custom_events', JSON.stringify(updated));
      loadEvents();
    } catch (err) {
      console.error('Error adding event:', err);
    }
  };

  const handleEditEvent = (updatedEvt) => {
    try {
      const storedCustom = localStorage.getItem('ceh_custom_events');
      let customEvents = storedCustom ? JSON.parse(storedCustom) : [];
      const existsInCustom = customEvents.some((e) => e.id === updatedEvt.id);

      if (existsInCustom) {
        customEvents = customEvents.map((e) => (e.id === updatedEvt.id ? updatedEvt : e));
      } else {
        customEvents = [updatedEvt, ...customEvents];
      }

      localStorage.setItem('ceh_custom_events', JSON.stringify(customEvents));
      loadEvents();
    } catch (err) {
      console.error('Error editing event:', err);
    }
  };

  const handleDeleteEvent = (eventId) => {
    try {
      const storedCustom = localStorage.getItem('ceh_custom_events');
      const customEvents = storedCustom ? JSON.parse(storedCustom) : [];
      const filtered = customEvents.filter((e) => e.id !== eventId);
      localStorage.setItem('ceh_custom_events', JSON.stringify(filtered));

      setEventsList((prev) => prev.filter((e) => e.id !== eventId));
    } catch (err) {
      console.error('Error deleting event:', err);
    }
  };

  const handleRegisterSuccess = (registration) => {
    try {
      const stored = localStorage.getItem('ceh_registrations');
      const registrations = stored ? JSON.parse(stored) : {};
      registrations[registration.eventId] = registration;
      localStorage.setItem('ceh_registrations', JSON.stringify(registrations));
      setRegisteredEvents(registrations);
    } catch (err) {
      console.error('Error updating ceh_registrations:', err);
    }
  };

  const handleOpenAuth = (mode = 'login') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const handleExploreClick = () => {
    setActiveView('explore');
    setTimeout(() => {
      const eventsElem = document.getElementById('events');
      if (eventsElem) {
        eventsElem.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleOpenCertificateForReg = (reg) => {
    setActiveCertReg(reg);
    setActiveView('certificates');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      
      {/* Navigation Header */}
      <Navbar
      currentUser={currentUser}
        activeView={activeView}
        onChangeView={setActiveView}
        onOpenAuth={handleOpenAuth}
        onOpenAttendance={() => setAttendanceModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        registrationCount={Object.keys(registeredEvents).length}
      />

      {/* Main Dynamic View Content */}
      <main className="flex-grow">
        {activeView === 'explore' && (
          <>
            <HeroSection
              onExploreClick={handleExploreClick}
              onHostClick={() => handleOpenAuth('signup')}
            />
            <EventsGrid
              events={eventsList}
              searchQuery={searchQuery}
              registeredEvents={registeredEvents}
              onSelectEvent={(event) => setSelectedEvent(event)}
            />
          </>
        )}

        {activeView === 'my-passes' && (
          <UserRegistrations
            events={eventsList}
            onSelectEvent={(event) => setSelectedEvent(event)}
            onOpenCertificates={handleOpenCertificateForReg}
            onExploreClick={handleExploreClick}
          />
        )}

        {activeView === 'certificates' && (
          <CertificatesSection
            events={eventsList}
            activeRegistration={activeCertReg}
          />
        )}

        {activeView === 'gallery' && (
          <GallerySection />
        )}

        {activeView === 'admin' && (
          <AdminPanel
            events={eventsList}
            onAddEvent={handleAddEvent}
            onEditEvent={handleEditEvent}
            onDeleteEvent={handleDeleteEvent}
            onOpenScanner={() => setAttendanceModalOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Auth Modal (Login / Sign Up) */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
      />

      {/* Event Details & Registration Modal */}
      <EventDetailModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onRegisterSuccess={handleRegisterSuccess}
      />

      {/* QR Attendance & Entry Check-In Modal */}
      <AttendanceModal
        isOpen={attendanceModalOpen}
        onClose={() => setAttendanceModalOpen(false)}
        onAttendanceUpdated={loadRegistrations}
      />

    </div>
  );
}
