import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

import { ThemeProvider } from './context/ThemeContext'

function App() {
    return (
        <ThemeProvider>
            <main className="relative min-h-screen font-sans">
                <Navbar />

                <div className="relative w-full">
                    <Hero />
                    <About />
                    <Skills />
                    <Experience />
                    <Projects />
                    <Contact />
                    <Footer />
                </div>
            </main>
        </ThemeProvider>
    )
}

export default App
