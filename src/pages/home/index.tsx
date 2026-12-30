import { Contact, Experience, Faq, Header, Hero, LetsTalk, Projects, Stack } from "@/widgets"

export const Home = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Stack />
        <Faq />
        <LetsTalk />
        <Contact />
      </main>
    </>
  )
}
