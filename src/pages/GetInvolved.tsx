import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import SplitIntro from '../components/SplitIntro'
import GroupCard, { groupPhotos } from '../components/GroupCard'
import { Container, Eyebrow, SectionHeading } from '../components/ui'
import { serveTeams } from '../content/site'

const connectGroups = [
  {
    title: "Sistah's Connect",
    body: 'A space for the women of PGC to grow in faith, sisterhood and purpose together.',
    photo: groupPhotos.sistahs,
  },
  {
    title: 'Brotherhood',
    body: 'Men of PGC building each other up in faith, discipline and purpose.',
    photo: groupPhotos.brotherhood,
  },
]

const contactAbout = (subject: string) => `/contact?subject=${encodeURIComponent(subject)}#contact-form`

export default function GetInvolved() {
  return (
    <>
      <PageHero src="/images/about-hero-flags.jpg" alt="PGC flags outside the church" imageClass="object-[50%_35%]" />

      <SplitIntro eyebrow="Serve with us" heading="Put your gifts to work.">
        <p>There are different ways to contribute while growing. Start with the area that feels right for you.</p>
        <p>
          Join a serve team to support the life and mission of PGC with your gifts, or find friendship and support beyond
          Sunday through one of our connect groups.
        </p>
      </SplitIntro>

      <section className="pt-[72px] md:pt-[150px]">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-0">
            <div>
              <Eyebrow className="md:text-cream/60">Connect groups</Eyebrow>
              <SectionHeading>Find your people.</SectionHeading>
            </div>
            <p className="max-w-[255px] text-[10px] leading-[1.6] text-muted-dark md:mb-1">
              Small groups. Real conversations. Build friendships, grow in faith, and find support beyond Sunday.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-[24px] md:mt-[47px] md:grid-cols-2 md:gap-[18px]">
            {connectGroups.map((g) => (
              <GroupCard key={g.title} {...g} tag="Connect group" cta="Join the Group" href={contactAbout(`Joining ${g.title}`)} />
            ))}
          </div>
        </Container>
      </section>

      <section id="serve-teams" className="pt-[88px] pb-[96px] md:pt-[130px] md:pb-[130px]">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-0">
            <div>
              <Eyebrow className="md:text-cream/60">Serve teams</Eyebrow>
              <SectionHeading>Find your team.</SectionHeading>
            </div>
            <p className="max-w-[255px] text-[10px] leading-[1.6] text-muted-dark md:mb-1">
              Willing to serve at PGC? Tell us which team you’re interested in, and we’ll proceed from there.
            </p>
          </div>

          <ul className="mt-10 grid grid-cols-1 border-t border-l border-line-dark sm:grid-cols-2 md:mt-[47px] md:grid-cols-3">
            {serveTeams.map((t) => (
              <li key={t.name} className="flex flex-col border-r border-b border-line-dark px-6 pt-[26px] pb-[24px]">
                <h3 className="font-serif text-[18px] leading-tight text-cream md:text-[17px]">{t.name}</h3>
                <p className="mt-3 text-[11px] leading-[1.7] text-cream/50 md:text-[10px]">{t.description}</p>
                <Link
                  to={contactAbout(`Serving: ${t.name}`)}
                  className="mt-auto self-start pt-5 text-[9px] font-semibold text-cream transition-colors hover:text-peach"
                >
                  Join Team →
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
