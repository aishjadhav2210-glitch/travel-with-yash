import { useEffect, useState, type FormEvent } from 'react'
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  TextField,
} from '@mui/material'
import type { SelectChangeEvent } from '@mui/material'
import {
  ArrowBack,
  ArrowForward,
  CalendarMonth,
  CheckCircleOutlined,
  ExpandMore,
  FavoriteBorder,
  LocationOnOutlined,
  MailOutlined,
  Menu as MenuIcon,
  NightsStayOutlined,
  PhoneIphone,
  TravelExplore,
} from '@mui/icons-material'
import './App.css'

const states = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
]

const tripLengths = [
  '3 nights / 4 days',
  '4 nights / 5 days',
  '5 nights / 6 days',
  '6 nights / 7 days',
  '7 nights / 8 days',
]

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const destinationGroups = [
  {
    title: 'Honeymoon packages',
    places: ['Andaman', 'Kerala', 'Himachal'],
  },
  {
    title: 'Family packages',
    places: ['Rajasthan', 'Gujarat'],
  },
  {
    title: 'Holiday packages',
    places: ['Spiti', 'Char Dham', '12 Jyotirlingam'],
  },
]

const destinations: Record<string, { image: string; tagline: string; description: string }> = {
  Andaman: {
    image: 'photo-1510414842594-a61c69b5ae57',
    tagline: 'Where turquoise waters meet untouched shores',
    description: 'Slow down on sunlit beaches, discover colourful coral reefs, and make island time your own.',
  },
  Kerala: {
    image: 'photo-1602216056096-3b40cc0c9944',
    tagline: 'Find your own rhythm in God’s Own Country',
    description: 'Drift through quiet backwaters, wander through green tea gardens, and savour a softer kind of escape.',
  },
  Himachal: {
    image: 'photo-1626621341517-bbf3d9990a23',
    tagline: 'A little closer to the clouds',
    description: 'Trade the everyday for mountain mornings, pine-scented trails, and charming hillside towns.',
  },
  Rajasthan: {
    image: 'photo-1477587458883-47145ed94245',
    tagline: 'Stories, colours, and royal stays',
    description: 'Explore magnificent forts, lively bazaars, and desert sunsets across India’s land of kings.',
  },
  Gujarat: {
    image: 'photo-1517248135467-4c7edcad34c4',
    tagline: 'A vibrant journey through western India',
    description: 'From timeless architecture to the wide-open Rann, discover a destination full of character.',
  },
  Spiti: {
    image: 'photo-1501785888041-af3ef285b470',
    tagline: 'Take the road less travelled',
    description: 'Follow high-altitude roads to ancient monasteries, dramatic valleys, and star-filled skies.',
  },
  'Char Dham': {
    image: 'photo-1464822759023-fed622ff2c3b',
    tagline: 'A journey for the soul',
    description: 'Make your way through the sacred Himalayan shrines on a thoughtfully planned pilgrimage.',
  },
  '12 Jyotirlingam': {
    image: 'photo-1548013146-72479768bada',
    tagline: 'A sacred journey across India',
    description: 'Plan a meaningful pilgrimage to the twelve revered Jyotirlinga temples of India.',
  },
}

const imageUrl = (photo: string) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=2200&q=85`

function App() {
  const [destination, setDestination] = useState('')
  const [duration, setDuration] = useState(tripLengths[0])
  const [month, setMonth] = useState('January')
  const [page, setPage] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [snackbar, setSnackbar] = useState('')
  const [searchSummary, setSearchSummary] = useState('')

  useEffect(() => {
    const updatePage = () => {
      const match = window.location.pathname.match(/^\/destinations\/([^/]+)\/?$/)
      const slug = match?.[1]
      const found = slug
        ? Object.keys(destinations).find((name) => name.toLowerCase().replaceAll(' ', '-') === slug)
        : undefined
      setPage(found ?? null)
    }

    updatePage()
    window.addEventListener('popstate', updatePage)
    return () => window.removeEventListener('popstate', updatePage)
  }, [])

  const navigateToDestination = (name: string) => {
    const slug = name.toLowerCase().replaceAll(' ', '-')
    window.history.pushState({}, '', `/destinations/${slug}`)
    setPage(name)
    setMobileMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goHome = () => {
    window.history.pushState({}, '', '/')
    setPage(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDestinationChange = (event: SelectChangeEvent) => setDestination(event.target.value)

  const handleExplore = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!destination) {
      setSnackbar('Choose a destination to start planning your trip.')
      return
    }
    setSearchSummary(`${destination} · ${duration} · ${month} 2027`)
  }

  const activeDestination = page ? destinations[page] : undefined

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="utility-bar">
          <a className="brand" href="/" onClick={(event) => { event.preventDefault(); goHome() }} aria-label="Travel with Yash home">
            <span className="brand-mark"><TravelExplore /></span>
            <span className="brand-copy">travel<span>with yash</span></span>
          </a>
          <div className="utility-links">
            <a href="tel:7798238282"><PhoneIphone /> <span>77982 38282</span></a>
            <a href="mailto:aishjadhav22@gmail.com"><MailOutlined /> <span>aishjadhav22@gmail.com</span></a>
            <Button className="login-button" onClick={() => setLoginOpen(true)}>Login <ArrowForward /></Button>
          </div>
          <button
            className="mobile-menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <MenuIcon />
          </button>
        </div>
        <nav className={`main-nav ${mobileMenuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <a className="nav-home" href="/" onClick={(event) => { event.preventDefault(); goHome() }}>Home</a>
          {destinationGroups.map((group) => (
            <div className="nav-group" key={group.title}>
              <button className="nav-trigger" type="button">
                {group.title} <ExpandMore />
              </button>
              <div className="dropdown-menu">
                <p>{group.title}</p>
                {group.places.map((place) => (
                  <button key={place} type="button" onClick={() => navigateToDestination(place)}>
                    <span>{place}</span><ArrowForward />
                  </button>
                ))}
              </div>
            </div>
          ))}
          <a className="nav-contact" href="mailto:aishjadhav22@gmail.com">Let’s plan your trip <ArrowForward /></a>
        </nav>
      </header>

      {activeDestination ? (
        <main>
          <section className="destination-hero" style={{ backgroundImage: `url("${imageUrl(activeDestination.image)}")` }}>
            <div className="destination-overlay" />
            <div className="destination-content">
              <Button className="back-button" onClick={goHome}><ArrowBack /> Back to explore</Button>
              <span className="eyebrow">A TRAVEL WITH YASH ESCAPE</span>
              <h1>{page}</h1>
              <p className="destination-tagline">{activeDestination.tagline}</p>
              <p className="destination-description">{activeDestination.description}</p>
              <Button className="destination-cta" onClick={() => { goHome(); setSnackbar(`Let’s start planning your ${page} trip!`) }}>
                Plan this trip <ArrowForward />
              </Button>
            </div>
            <div className="destination-caption"><LocationOnOutlined /> India · Made just for you</div>
          </section>
          <section className="destination-note">
            <span className="eyebrow">YOUR JOURNEY, YOUR WAY</span>
            <h2>More than a destination.<br />A story you’ll bring home.</h2>
            <p>Tell us what you love and we’ll help turn it into a trip that feels like yours.</p>
            <Button className="text-link" onClick={goHome}>Build your custom plan <ArrowForward /></Button>
          </section>
        </main>
      ) : (
        <main>
          <section className="home-hero">
            <div className="hero-image" />
            <div className="hero-shade" />
            <div className="hero-copy">
              <span className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT CHAPTER STARTS HERE</span>
              <h1>Go somewhere<br /><em>that moves you.</em></h1>
              <p>Thoughtful trips, made around you.<br />All you have to do is choose a direction.</p>
              <a className="discover-link" href="#popular">Find your kind of escape <ArrowForward /></a>
            </div>
            <div className="hero-stamp"><span>MADE FOR</span><strong>YOUR<br />KIND OF<br /><i>WONDER</i></strong><FavoriteBorder /></div>

            <form className="trip-planner" onSubmit={handleExplore}>
              <div className="planner-heading">
                <div><span className="eyebrow">THE GOOD PART STARTS NOW</span><h2>Plan your getaway</h2></div>
                <span className="planner-step">01 <span>/ 03</span></span>
              </div>
              <div className="planner-fields">
                <FormControl className="planner-field" variant="standard">
                  <InputLabel id="destination-label"><LocationOnOutlined /> Where to?</InputLabel>
                  <Select
                    labelId="destination-label"
                    id="destination"
                    value={destination}
                    onChange={handleDestinationChange}
                    disableUnderline
                    displayEmpty
                    renderValue={(value) => value || <span className="select-placeholder">Choose a state</span>}
                    inputProps={{ 'aria-label': 'Destination state' }}
                  >
                    {states.map((state) => <MenuItem key={state} value={state}>{state}</MenuItem>)}
                  </Select>
                </FormControl>
                <FormControl className="planner-field" variant="standard">
                  <InputLabel id="duration-label"><NightsStayOutlined /> How long?</InputLabel>
                  <Select
                    labelId="duration-label"
                    id="duration"
                    value={duration}
                    onChange={(event) => setDuration(event.target.value)}
                    disableUnderline
                    inputProps={{ 'aria-label': 'Trip duration' }}
                  >
                    {tripLengths.map((length) => <MenuItem key={length} value={length}>{length}</MenuItem>)}
                  </Select>
                </FormControl>
                <FormControl className="planner-field month-field" variant="standard">
                  <InputLabel id="month-label"><CalendarMonth /> When?</InputLabel>
                  <Select
                    labelId="month-label"
                    id="month"
                    value={month}
                    onChange={(event) => setMonth(event.target.value)}
                    disableUnderline
                    renderValue={(value) => `${value} 2027`}
                    inputProps={{ 'aria-label': 'Travel month in 2027' }}
                  >
                    {months.map((monthOption) => <MenuItem key={monthOption} value={monthOption}>{monthOption} 2027</MenuItem>)}
                  </Select>
                </FormControl>
                <Button className="explore-button" type="submit">Explore <ArrowForward /></Button>
              </div>
              {searchSummary && (
                <div className="search-result" role="status">
                  <CheckCircleOutlined /> <span>Your trip starts here: <strong>{searchSummary}</strong></span>
                </div>
              )}
              <div className="planner-footnote"><span><CheckCircleOutlined /> Made for your pace</span><span>Thoughtful journeys, always.</span></div>
            </form>
            <div className="hero-index">01 <span>—</span> 03</div>
          </section>

          <section className="popular-section" id="popular">
            <div className="section-heading">
              <div><span className="eyebrow">A FEW PLACES TO BEGIN</span><h2>Somewhere worth<br /><em>getting lost.</em></h2></div>
              <p>Every place has a feeling.<br />Find the one that feels like you.</p>
            </div>
            <div className="destination-cards">
              {[
                { name: 'Kerala', note: 'BACKWATER DAYS', image: 'photo-1602216056096-3b40cc0c9944', category: 'Slow down & unwind' },
                { name: 'Himachal', note: 'MOUNTAIN AIR', image: 'photo-1626621341517-bbf3d9990a23', category: 'Find your altitude' },
                { name: 'Rajasthan', note: 'DESERT STORIES', image: 'photo-1477587458883-47145ed94245', category: 'A little royal magic' },
              ].map((place, index) => (
                <button className="destination-card" type="button" key={place.name} onClick={() => navigateToDestination(place.name)}>
                  <img src={imageUrl(place.image)} alt="" />
                  <span className="card-number">0{index + 1}</span>
                  <span className="card-note">{place.note}</span>
                  <span className="card-info"><span><small>{place.category}</small><strong>{place.name}</strong></span><span className="card-arrow"><ArrowForward /></span></span>
                </button>
              ))}
            </div>
          </section>
          <section className="closing-banner">
            <span className="eyebrow">NO TEMPLATES. NO RUSH.</span>
            <p>Your kind of trip, <em>from the very first hello.</em></p>
            <a href="mailto:aishjadhav22@gmail.com">Tell us what you’re dreaming of <ArrowForward /></a>
          </section>
        </main>
      )}

      <footer className="site-footer">
        <a className="footer-brand" href="/" onClick={(event) => { event.preventDefault(); goHome() }}>travel <span>with yash</span></a>
        <p>Made for the places that stay with you.</p>
        <span>© 2027 Travel with Yash</span>
      </footer>

      <Dialog open={loginOpen} onClose={() => setLoginOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Welcome back</DialogTitle>
        <DialogContent>
          <p className="login-copy">Sign in to keep your travel plans close.</p>
          <TextField autoFocus fullWidth label="Email address" type="email" margin="normal" />
          <TextField fullWidth label="Password" type="password" margin="normal" />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setLoginOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => { setLoginOpen(false); setSnackbar('Sign-in is coming soon. Please contact us to plan your trip.') }}>Continue</Button>
        </DialogActions>
      </Dialog>
      <Snackbar open={Boolean(snackbar)} autoHideDuration={4500} onClose={() => setSnackbar('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="info" variant="filled" onClose={() => setSnackbar('')}>{snackbar}</Alert>
      </Snackbar>
    </div>
  )
}

export default App
