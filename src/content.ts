export const CLUB = 'TU Quant Club'
export const TAGLINE = 'Quantitative Trading Club · Munich'
export const EMAIL = 'tuquantclub@gmail.de'
// TODO: replace with the real application form link
export const APPLY_URL = '#/apply'
export const LINKEDIN_URL = 'https://www.linkedin.com/tuquantclub'
export const INSTAGRAM_URL = 'https://www.instagram.com/tuquantclub'

export const STATS = [
  { value: 2019, label: 'Founded', plain: true },
  { value: 40, suffix: '+', label: 'Active members' },
  { value: 4, label: 'Industry partners' },
]

export const EVENTS = [
  {
    day: 'Oct 14',
    weekday: 'Wednesday · 19:00',
    type: 'Social',
    title: 'Kickoff Mixer',
    text: 'Meet the board and this semester’s new members over drinks and pizza.',
  },
  {
    day: 'Oct 21',
    weekday: 'Wednesday',
    type: 'Workshop',
    title: 'Intro to Python for Quant Finance',
    text: 'A hands-on workshop for members with no coding background. Limited seats.',
  },
  {
    day: 'Nov 08',
    weekday: 'Sunday',
    type: 'Competition',
    title: 'Case Competition',
    text: 'Teams compete on a live portfolio-construction case, judged by alumni.',
  },
  {
    day: 'Nov 29',
    weekday: 'Sunday · Frankfurt',
    type: 'Industry',
    title: 'Industry Night',
    text: 'Talks and Q&A with analysts from our partner firms in Frankfurt.',
  },
]

export const TEAM = [
  { role: 'President', about: 'Leads the board, sets the club\'s direction and keeps every semester moving.', c: '#2e5ae4' },
  { role: 'VP Research', about: 'Runs the research track and edits the articles members publish.', c: '#1f9e89' },
  { role: 'VP Events', about: 'Plans the calendar: workshops, lectures, case nights and trips.', c: '#442572' },
  { role: 'Head of Partnerships', about: 'Our link to trading firms, banks and sponsors.', c: '#35b779' },
  { role: 'Treasurer', about: 'Owns the budget, sponsorship funds and reimbursements.', c: '#2e48c8' },
  { role: 'Workshops Lead', about: 'Builds the hands-on sessions, from Python basics to options pricing.', c: '#6dcd59' },
  { role: 'Research Lead', about: 'Mentors research groups from first idea to finished write-up.', c: '#31688e' },
  { role: 'Social Lead', about: 'Keeps the community together outside the lecture hall.', c: '#fde725' },
]

export const VIRIDIS = [
  '#440154', '#482878', '#3e4a89', '#31688e', '#26828e',
  '#1f9e89', '#35b779', '#6dcd59', '#b4de2c', '#fde725',
]

export function viridis(t: number) {
  const i = Math.round(Math.min(1, Math.max(0, t)) * (VIRIDIS.length - 1))
  return VIRIDIS[i]
}

// Partner logos live in public/partners/. Export the white variant of each
// logo from the Figma "Partner Logos" page over the placeholder SVGs (see README there).
// If a file is missing, the banner shows the firm's name as a wordmark instead.
export const PARTNERS = [
  { name: 'Optiver', logo: 'partners/optiver.svg', url: 'https://optiver.com' },
  { name: 'Jane Street', logo: 'partners/jane-street.svg', url: 'https://www.janestreet.com' },
  { name: 'IMC', logo: 'partners/imc.svg', url: 'https://www.imc.com' },
  { name: 'Susquehanna', logo: 'partners/susquehanna.svg', url: 'https://sig.com' },
]
