import Hero from '../components/Hero'
import { About, Expertise } from '../components/About'
import Projects from '../components/Projects'
import { Experience, Education, Gallery } from '../components/Background'
import GitHubRepos from '../components/GitHubRepos'
import Contact from '../components/Contact'
import { useContent } from '../lib/content'
import { useMeta } from '../hooks/useMeta'

export default function Home() {
  const { profile } = useContent()
  useMeta(`${profile.name} | ${profile.tagline}`, 'Software Engineer in Dhaka building enterprise, web and mobile software: backend services, database design, testing and Linux deployment.')
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <Projects />
      <Experience />
      <Education />
      <Gallery />
      <GitHubRepos />
      <Contact />
    </>
  )
}
