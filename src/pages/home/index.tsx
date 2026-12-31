import { Contact, Experience, Faq, Header, Hero, LetsTalk, PhoneFlight, Projects, Stack } from "@/widgets"

export const Home = () => {
  return (
    <>
      <Header />
      <main className="relative">
        <Hero />
        <Projects />
        <Experience />
        <Stack />
        <Faq />
        <LetsTalk />
        <Contact />
        <PhoneFlight />
      </main>
    </>
  )
}
