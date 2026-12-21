'use client';

import { useCallback, useState } from 'react';
import IntroGate from './IntroGate';
import Hero from './Hero';
import About from './About';
import CoreSkills from './CoreSkills';
import Work from './Work';
import Components from './Components';
import BlogTeasers from './BlogTeasers';
import YouTube from './YouTube';
import Contact from './Contact';
import Footer from './Footer';
import PageThread from './PageThread';

export default function Home() {
  const [entered, setEntered] = useState(false);
  const onEntered = useCallback(() => setEntered(true), []);

  return (
    <>
      <IntroGate onEntered={onEntered} />
      <PageThread />
      <Hero entered={entered} />
      <main>
        <About />
        <CoreSkills />
        <Work />
        <Components />
        <BlogTeasers />
        <YouTube />
        <Contact />
      </main>
      <Footer variant="home" />
    </>
  );
}
