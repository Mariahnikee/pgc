// Shared church details used across pages, from PGC's information checklist.
// Anything still unconfirmed is left as `null` or empty, and the site hides it.

export const times = {
  sunday: '12:00 noon' as string | null,
  bibleStudy: '8:00PM on Zoom' as string | null,
}

export const location = 'Providence, RI'
export const address = '213 Laurel Hill Ave, Providence, RI 02909'
export const mapUrl = 'https://maps.google.com/?q=213+Laurel+Hill+Ave,+Providence,+RI+02909'

// The checklist gave this address twice: "PecGenChurchRI" for forms and "PecGenChruchRI" for display.
// The second looks like a typo, so both use the first. TODO(PGC): confirm.
export const contactEmail = 'PecGenChurchRI@gmail.com'

const withTime = (label: string, time: string | null) => (time ? `${label} · ${time}` : label)

export const sundayGathering = withTime('Sunday Gathering', times.sunday)
export const bibleStudy = withTime('Wednesday Bible Study', times.bibleStudy)

export const youtubeUrl = 'https://www.youtube.com/@rccgpgc/videos'

// TODO(PGC): TikTok link to be provided; a null link is hidden.
export const socials: { label: string; href: string | null }[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/Pec_Gen_Church/' },
  { label: 'YouTube', href: youtubeUrl },
  { label: 'TikTok', href: null },
]

// Pillar scripture references, kept in one place so Home and About agree.
// TODO(PGC): the copy doc asks to confirm each pairing and the preferred translation.
export const pillarRefs = {
  followChrist: 'Matthew 28:19',
  fellowship: 'Psalm 133:1',
  fulfillPurpose: 'Jeremiah 1:5',
  haveFun: 'Psalm 16:11',
}

export type Leader = { role: string; name: string; bio: string; photo?: string }

// TODO(PGC): the Lead Pastors' name field reads "Pastor & Dr. Faith Ajiboye" while their bio says
// "Pastors TJ and Tolu Ajiboye": confirm the preferred names. Photos and the Ministry Director are still to come.
export const leaders: Leader[] = [
  {
    role: 'Lead Pastors',
    name: 'Pastor & Dr. Faith Ajiboye',
    bio: 'Pastors TJ and Tolu Ajiboye are passionate about raising a generation of believers who love God, grow in their faith and live purposefully. Their heart is to build a Christ-centered community where people can experience God, develop meaningful relationships and discover their God-given purpose.',
  },
  {
    role: 'Associate Pastor',
    name: 'Pastor Favour Falano',
    bio: 'Pastor Favour Falano is passionate about prayer, spiritual growth, discipleship and empowering believers to walk in their God-given purpose. He supports the spiritual and operational growth of PGC and is committed to building a thriving community of believers.',
  },
]

export type Testimony = { quote: string; attribution: string }

// TODO(PGC): add only approved, authentic testimonies. The section stays hidden while this is empty.
export const testimonies: Testimony[] = []

export type ServeTeam = { name: string; description: string }

export const serveTeams: ServeTeam[] = [
  { name: 'Prayer Team', description: 'Building a culture of prayer and intercession while standing in faith with individuals, families and the church.' },
  { name: 'Teaching Team', description: "Helping believers grow in their understanding of God's Word through engaging, practical and Spirit-led teachings." },
  { name: 'Welfare Team', description: 'Extending the love of Christ through intentional care, encouragement, follow-ups and practical support for our church family.' },
  { name: 'Sanitation Team', description: 'Creating a clean, comfortable and welcoming environment where everyone can fellowship and worship.' },
  { name: 'PGC Seeds Team', description: 'Nurturing the next generation through fun, engaging and age-appropriate Bible teachings that help children develop a personal relationship with God.' },
  { name: 'Ushering Team', description: 'Creating a warm and welcoming experience for everyone who walks through our doors, from first-time guests to regular members.' },
  { name: 'Events Team', description: 'Bringing people together through creative, meaningful and memorable experiences that strengthen fellowship and build community.' },
  { name: 'Pec Gen Worship Team', description: 'Leading people into heartfelt worship and creating an atmosphere where lives are transformed through the presence of God.' },
  { name: 'Media & Technical Team', description: 'Using technology, sound, photography and videography to support worship experiences and extend the reach of the Gospel.' },
  { name: 'Social Media & Content Creation Team', description: 'Sharing the message of Christ and the PGC experience through creative digital content, storytelling and online engagement.' },
  { name: 'Administration & Operations Team', description: 'Supporting the vision of PGC through effective planning, communication, coordination and organization across ministries.' },
  { name: 'Finance Team', description: 'Promoting faithful stewardship and accountability through the responsible management of church resources.' },
  { name: 'Outreach & Evangelism Team', description: 'Sharing the love and message of Jesus Christ beyond the walls of the church through evangelism and community outreach.' },
]

export type GivingMethod = { name: string; handle: string; note: string; href?: string }

// From the checklist. TODO(PGC): test each link and handle before launch.
export const givingMethods: GivingMethod[] = [
  { name: 'Zelle', handle: 'Rccgpgc@gmail.com', note: 'Send through your bank app (Bank of America account).' },
  { name: 'Cash App', handle: '$PecGenChurch', note: 'Send from the Cash App.', href: 'https://cash.app/$PecGenChurch' },
  { name: 'Venmo', handle: '@PecGenChurch', note: 'Send from the Venmo app.', href: 'https://venmo.com/u/PecGenChurch' },
]
