import type { ReactNode } from 'react'
import { Reveal } from '../components/Reveal'
import { CLUB, EMAIL } from '../content'

/** Shown wherever the club still has to supply real details. */
function Fill({ children }: { children: ReactNode }) {
  return <mark className="fill">{children}</mark>
}

function LegalPage({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated: string; children: ReactNode }) {
  return (
    <div className="page">
      <section className="legal container">
        <Reveal as="span" className="eyebrow">{eyebrow}</Reveal>
        <Reveal as="h1" className="h1 legal__title" delay={80}>{title}</Reveal>
        <Reveal as="p" className="muted legal__updated" delay={140}>Last updated: {updated}</Reveal>
        <Reveal className="legal__body" delay={200}>{children}</Reveal>
      </section>
    </div>
  )
}

export function Imprint() {
  return (
    <LegalPage eyebrow="Legal" title="Imprint" updated="October 2026">
      <h2>Information according to § 5 DDG</h2>
      <p>
        {CLUB}
        <br />
        <Fill>TU Quant Club”</Fill>
        <br />
        <Fill>Arcisstraße 21</Fill>
        <br />
        <Fill>80333</Fill> Munich, Germany
      </p>

      <h2>Represented by</h2>
      <p>
        <Fill>President: Luis Q. Gonzales, Vice-President: Rafeal Zimmer</Fill>
      </p>

      <h2>Contact</h2>
      <p>
        Email: luis.gonzales@tuquantclub.com {EMAIL}
      </p>

      <h2>Register entry</h2>
      <p>
        <Fill>Register court and register number TO DO STILL</Fill>
      </p>

      <h2>Responsible for content according to § 18 (2) MStV</h2>
      <p>
        <Fill>Name and address of the responsible person</Fill>
      </p>

      <h2>Affiliation</h2>
      <p>
        {CLUB} is an independent student society. Unless stated otherwise, it is not an official body of any
        university, and the content of this website does not represent the views of any university.
      </p>
    </LegalPage>
  )
}

export function Privacy() {
  return (
    <LegalPage eyebrow="Legal" title="Data Privacy" updated="October 2026">
      <h2>1. Who is responsible</h2>
      <p>
        The controller for data processing on this website is {CLUB}, <Fill>full address as in the imprint</Fill>,
        email: {EMAIL}.
      </p>

      <h2>2. Hosting</h2>
      <p>
        This website is hosted on <Fill>hosting provider, e.g. GitHub Pages (GitHub Inc., USA)</Fill>. When you visit
        the site, the host processes technical data such as your IP address, the date and time of the request and your
        browser type in server log files. This is needed to deliver the site securely (Art. 6 (1)(f) GDPR).
      </p>

      <h2>3. Cookies and tracking</h2>
      <p>
        This website does not use cookies, analytics or tracking tools. The interactive charts run entirely in your
        browser and do not send any data.
      </p>

      <h2>4. Contacting us and applying</h2>
      <p>
        If you email us or submit an application, we process the details you send (such as your name, email address,
        study programme and CV) only to answer you and to run the application process (Art. 6 (1)(b) GDPR). We delete
        application data <Fill>retention period, e.g. six months after the decision</Fill>, unless you join the club.
        The application form is provided by <Fill>form provider, e.g. Google Forms or Tally</Fill>.
      </p>

      <h2>5. External links</h2>
      <p>
        Links to LinkedIn, Instagram and other sites take you to services operated by third parties. Their own privacy
        policies apply there. Since our website contains links to external third-party websites over whose content we have no control. The respective operators are responsible for that content. Should we become aware of any legal violations on linked pages, we will remove the corresponding links immediately.
      </p>

      <h2>6. Your rights</h2>
      <p>
        You have the right to access, rectification, erasure, restriction of processing, data portability and to
        object to processing of your personal data (Art. 15–21 GDPR). To use these rights, email {EMAIL}. You also have
        the right to lodge a complaint with a data protection authority, for example the Bavarian State Office for Data
        Protection Supervision (BayLDA).
      </p>

      <h2>7. Newsletter </h2>
      <p>
        If you have subscribed to the newsletter on our club website, we use your email address to send you the newsletter 
        regularly and to keep you informed about the club. The legal basis for sending the newsletter is your consent (Art. 6(1)(1)(a) GDPR). 
        You can withdraw your consent at any time to stop receiving the newsletter. 
        To do so, click "unsubscribe" at the bottom of the newsletter email, 
        or write to us at tbd@tbd.com or by post. We use Newsletter Tool to send the newsletter.
        The email address you provided for receiving the newsletter will be deleted as soon as you withdraw 
        your consent, unless this email address is also used for communication between the club and you other than 
        sending the newsletter.
      </p>


      <h2>8. Data Processing in the Context of Our Club Activities </h2>
      <h3>Member Management</h3>
      <p>
        Member data (...) is processed by the respective officers of our club only for the tasks assigned to them. Specifically, this means:
        If the board needs member data to carry out its tasks, it may access all member data required for this purpose. This includes in particular tbd.
        The purpose of processing member data is to pursue the club’s purpose and to administer the club. The legal basis is club membership (Art. 6(1)(b) GDPR).
        Current member data is stored for the duration of membership and for xyz months thereafter.
      </p>


      <h3>Photos at Events</h3>
      <p> Photos of our club activities are published on our website for public relations purposes.
        The legal basis for publishing the following photos of adults on our website is our club’s legitimate interest as described below, pursuant to Art. 6(1)(f) GDPR:
      </p>
      <ul>
        <li>Team photos, based on our legitimate interest in informing about club activities (here: the team line-up),</li>
        <li>Photos relating to the game or event, based on our legitimate interest in reporting on (sporting) events,</li>
        <li>Photos of the audience attending the event, or photos in which people appear only incidentally, based on our legitimate interest in reporting on the event and its success.</li>
      </ul>

      <p>
        You have the right to object to the use of any such photo in which you appear, pursuant to Art. 21(1) GDPR. The club will review whether there are compelling legitimate grounds for the processing that override your interests, rights and freedoms. If not, the photo in question will be deleted.
      </p>

      <h3>Disclosure of Data to Recipients Outside the Club</h3>
      <p>Our club discloses member data to the following recipients: tbd</p>

      <h3>Your Rights as a Data Subject</h3>
      <p>If we process your personal data, you have the following rights:</p>
        <ul>
          <li>the right to access the data processed and to receive a copy,</li>
          <li>the right to rectification if we process inaccurate data about you,</li>
          <li>the right to erasure, unless exceptions apply that require us to keep the data, such as retention obligations or limitation periods,</li>
          <li>the right to restriction of processing,</li>
          <li>the right to withdraw your consent to data processing at any time,</li>
          <li>the right to object to processing carried out in the public interest or based on legitimate interest,</li>
          <li>the right to data portability,</li>
          <li>
            the right to lodge a complaint with a data protection supervisory authority if you believe we are not processing your data properly. The authority responsible for our club is the Bavarian State Office for Data Protection Supervision (Bayerisches Landesamt für Datenschutzaufsicht, BayLDA). If you live in another German state or outside Germany, you can also contact the data protection authority there.
          </li>
        </ul>
      </LegalPage>
  )
}

export function Disclaimer() {
  return (
    <LegalPage eyebrow="Legal" title="Disclaimer" updated="October 2026">
      <h2>No investment advice</h2>
      <p>
        Everything on this website and at {CLUB} events, including workshops, lectures, research articles, models
        and simulations, is for educational purposes only. It is not investment, financial, legal or tax advice, and
        it is not a recommendation to buy or sell any financial instrument. Trading involves risk, including the loss
        of your capital.
      </p>

      <h2>Simulations and data</h2>
      <p>
        The charts and interactive models on this site, such as the volatility surface and the Monte Carlo lab, use
        simulated data. They do not show real market prices and say nothing about future performance.
      </p>

      <h2>Accuracy of content</h2>
      <p>
        We prepare our content carefully, but we cannot guarantee that it is complete, correct or up to date. Opinions
        in research articles belong to their authors and not to the club as a whole.
      </p>

      <h2>External links</h2>
      <p>
        This website links to external sites. We have no control over their content and are not responsible for it.
        The operator of a linked site is always responsible for its content. If we become aware of unlawful content on
        a linked site, we will remove the link.
      </p>

      <h2>Copyright</h2>
      <p>
      The content published on this website is subject to German copyright law. Any use beyond the statutory limits of copyright law requires the written consent of the respective rights holders. Where content on this site was not created by the site operator, the copyrights of third parties are respected. Third-party content is marked as such.
      </p>
    </LegalPage>
  )
}
