// The long-form write-ups live in src/articles/ as plain Markdown files —
// see the notes at the top of src/articles.js for the format.
import { article } from './articles.js'

export const profile = {
  // the flip charset in About.jsx is lowercase a-z
  headline: 'hi my name is jenny',
  blurb: 'senior @ Cornell University, aspiring ASIC design engineer!',
  linkedin: 'https://www.linkedin.com/in/jenny-sojung-lee',
  email: 'jenny.soj.lee@gmail.com',
}

// An entry with an `article` becomes clickable and grows a
// "read more about my experience!" button that opens the write-up.
export const experience = [
  {
    logo: '/logos/amd.png',
    role: 'Logic Design Engineer Co-op',
    org: 'Advanced Micro Devices',
    dates: 'Jan 2026 – Aug 2026',
    bullets: [
      'Debugged next-generation low-power DDR PHY RTL datapath modules',
      'Owned reset domain crossing methodology and sign-off',
      'Built AI-powered module testbench generation and regression error parsing tools in Python',
    ],
    skills: ['SystemVerilog', 'Synopsys Verdi', 'Siemens Questa RDC', 'Python', 'Tcl', 'Perl'],
    article: article('amd-logic-design-coop'),
  },
  {
    logo: '/logos/cadence.png',
    role: 'Digital ASIC Design Intern',
    org: 'Cadence Design Systems',
    dates: 'May 2025 – Aug 2025',
    bullets: [
      'Executed full RTL-to-GDSII flow for a kitchen sous-vide controller ASIC (SkyWater 130nm) and Tensilica HiFi3 Audio Engine (GPDK 45nm)',
      'Cut routing congestion hotspots, closed timing, and optimized for power, performance, and area for both ASIC designs'
    ],
    skills: ['Cadence Genus', 'Cadence Innovus', 'Tcl'],
    article: article('cadence-asic-intern'),
  },
  {
    logo: '/logos/cornell.png',
    role: 'Undergraduate Teaching Assistant',
    org: 'Cornell University',
    dates: 'Aug 2024 - Present',
    bullets: [
      'Fall 2024 - ECE 2100: Introduction to Circuits',
      'Fall 2025, Fall 2026 - ECE 4800/ECE 5280: Optimal System Design and Analysis',
      'Fall 2026 - ECE 4750/ECE 5740/CS 4420: Computer Architecture'
    ],
    skills: ['Oscilloscopes', 'Signal Generators', 'Circuit Design', 'Verilog', 'Python'],
    article: article('cornell-ta'),
  },
]

// Each project card opens a full write-up. Optional fields:
//   repo    - GitHub URL; renders a clickable GitHub logo button on the card + page
//   report  - path to a PDF in public/; renders a "read the report!" button
//   href    - any other link (demo, write-up, course page); shown as a text link
//   article - the write-up, as article('name-of-file-in-src-articles')
//             Leave it out and the card still opens, just with the blurb only.
export const projects = [
  {
    media: [
      { src: '/media/miami.png', alt: 'Energy-efficient path found for Miami, FL' },
      { src: '/media/buckhannon.png', alt: 'Energy-efficient path found for Buckhannon, WV' },
    ],
    name: 'Energy-Efficient Route-Planning Program',
    blurb: 'Linear programming application for energy-efficient route-planning for autonomous EVs',
    tags: ['CVXPY', 'OpenStreetMap API', 'Open-Meteo Elevation API', 'Python'],
    repo: 'https://github.com/jenny-soj-lee/ece4800-final-project',
    report: '/reports/ece4800-energy-efficient-routing.pdf',
    article: article('energy-efficient-route-planning'),
  },
  {
    media: [
      { src: '/media/pcb-board.gif', alt: 'Rotating 3D render of the AUX_V4 board' },
      { src: '/media/pcb-board-top.jpg', alt: 'Top view of the AUX_V4 board layout' },
    ],
    name: 'Auxiliary & Safety System PCB',
    blurb: 'Built for 2026 Cornell Electric Vehicles entry car in Shell Eco Marathon',
    tags: ['Altium Designer', 'PCB Design', 'LTSpice'],
    article: article('aux-safety-pcb'),
  },
  {
    media: [
      { src: '/media/fish.png', alt: 'Fish' },
    ],
    name: 'No FRDM for the Fish',
    blurb: 'Built using NXP FRDM KL28Z MCU board',
    tags: ['MCUXpresso', 'C', 'Python', 'Tkinter GUI'],
    repo: 'https://github.com/jenny-soj-lee/no-frdm-for-fish',
    article: article('no-frdm-for-the-fish'),
  },
]

export const resume = '/resume/portfolio_resume.pdf'

// photos: files in public/photos/. `text` is caption under each card.
export const photos = [
  { image: '/photos/rainier-chipmunk.jpg', text: 'Paradise Valley Squirrel' },
  { image: '/photos/singing-beach-cove.jpg', text: 'Singing Beach' },
  { image: '/photos/laguna-bird.jpg', text: 'Sanderling' },
  { image: '/photos/hammond-castle-courtyard.jpg', text: 'Hammond Castle' },
  { image: '/photos/boston-common-ducklings.jpg', text: 'Ducks @ Boston Public Garden' },
  { image: '/photos/seagulls.jpg', text: 'Manchester-by-the-Sea Beach' },
  { image: '/photos/boston-common-squirrel.jpg', text: 'Boston Common Squirrel' },
  { image: '/photos/zakim-bridge-dusk.jpg', text: 'Zakim Bridge' },
  { image: '/photos/big-bird.jpg', text: 'Long-billed Curlew' },
  { image: '/photos/singing-beach-dog.jpg', text: 'Beach Dog' },
  { image: '/photos/public-garden-squirrel.jpg', text: 'Boston Public Garden Squirrel' },
  { image: '/photos/seattle-waterfront.jpg', text: 'Elliott Bay' },
  { image: '/photos/manchester.jpg', text: 'Motif #1 Rockport, MA' },
  { image: '/photos/mount-rainier.jpg', text: 'Mt. Rainier' },
  { image: '/photos/tatoosh-range.jpg', text: 'Tatoosh Range' },
  { image: '/photos/alpine-asters.jpg', text: 'Alpine Asters' },
  { image: '/photos/rocks.jpg', text: 'Waves on Laguna Beach' },
]

// gallery: 'photos' renders the circular gallery under that interest.
export const interests = [
  {
    title: 'Photography & Squirrel Watching',
    body: 'Shot on Sony a6400 with 16-50mm f/3.5-5.6 Lens',
    gallery: 'photos',
  },
  {}
]
