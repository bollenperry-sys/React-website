import mapLimburg from './Limburg.png';
import './App.css';
import React, { useState } from 'react';
import { MapPin, Phone, Mail,
   Clock, Package, Truck, Warehouse,
  Zap, ArrowRight, Menu, X, CheckCircle, Globe,
  Shield, Users, 
  Check} from 'lucide-react';

export default function CtrlAllWebsite() {
  const [currentPage, setCurrentPage] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

 
const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Diensten' },
  { id: 'about', label: 'Wie zijn wij?' },
  { id: 'why', label: 'Waarom CTRl-All?' },
  { id: 'contact', label: 'Contact' },
  { id: 'login', label: 'Login' },
];

const services = [
  {
    icon: <Truck size={40} />,
    title: 'Transport',
    description: 'Betrouwbaar nationaal en internationaal transport voor al uw goederen'
  },
  {
    icon: <Warehouse size={40} />,
    title: 'Opslag',
    description: 'Veilige en flexibele opslagoplossingen met moderne facaliteiten' 
  },
  {
    icon: <Package size={40} />,
    title: 'Distributie',
    description: 'Efficiënte distributie naar elke gewenste bestemming'
  },
  {
    icon:<Zap size={40} />,
    title: 'Spoedlevering',
    description: 'Ultrasnelle levering voor urgente zendingen, 24/7 beschikbaar'
  },
  {
    icon: <Globe size={40} />,
    title: 'Wereldwijde Logistiek',
    description: 'Internationale verzending naar meer dan 150 landen'
  },
  {
    icon: <Shield size={40} />,
    title: 'Verzekerde Zending',
    description: 'Volledige verzekering en tracking voor uw gemoedsrust' 
  }
];

const team = [
  {
    name: 'Naam persoon',
    role: 'Functie',
    image: "#"
  },
    {
    name: 'Naam persoon',
    role: 'Functie',
    image: "#"
  },
    {
    name: 'Naam persoon',
    role: 'Functie',
    image: "#"
  },
];

const whyChooseUs= [
  {
    icon: <CheckCircle size={32} />,
    title: '24/7 Beschikbaarheid',
    description: 'Onze diensten zijn altijd beschikbaar, dag en nacht'
  },
    {
    icon: <CheckCircle size={32} />,
    title: '20+ Jaar Ervaring',
    description: 'Bewezen expertise in de logistieke sector'
  },
    {
    icon: <CheckCircle size={32} />,
    title: 'Duurzaam',
    description: 'Milieuvriendelijke oplossingen voor een betere toekomst'
  },
    {
    icon: <CheckCircle size={32} />,
    title: 'Persoonlijke Service',
    description: 'Elke klant krijgt een dedicated account manager'
  }
];

const Homepage = () => (
  <div className="page-content">
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">
          Welkom bij <span className="brand-highlight">CTRL-All</span>
        </h1>
        <p className="hero-subtitle">
          Uw betrouwbare partner in logistiek en transport
        </p>
        <button className="cta-button" onClick={() => setCurrentPage('contact')}>
          Neem contact op <ArrowRight size={20} />
        </button>
      </div>
    </section>

    <section className="intro-section">
      <div className="container">
        <div className="intro-grid">
          <div className="intro-text">
            <h2>Volledige controle over uw logistiek</h2>
            <p>
              Bij CTRL-All begrijpen we dat logistiek de levensader van uw bedrijf is.
              Met meer dan 20 jaar ervaring bieden wij een compleet pakket aan diensten voor transport, opslag en distributie.
            </p>
            <p>
            Van spoedleveringen tot internationale verzendingen - wij verzorgen het
            allemaal met de hoogste standaard van service en betrouwbaarheid.
            </p>
            <button className="secondary-button" onClick={() => setCurrentPage('services')}>
            Bekijk onze Diensten
            </button>
          </div>
          <div className="intro-image">
            <img src="#"/>
          </div>
        </div>
      </div>
    </section>

    <section className="services-preview">
      <div className="container">
        <h2 className="section-title">Onze Diensten</h2>
        <div className="services-grid-preview">
          {services.slice(0, 3).map((service, index) => (
            <div key={index} className="service-card preview" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="service-icon">{service.icon}</div>
              <h3>service.title</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <button className="secondary-button" onClick={() => setCurrentPage('services')}>
            All Diensten <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  </div>
);

const ServicePage = () => (
  <div className="page-content">
    <section className="page-hero">
      <div className="container">
        <h1 className="page-title">Onze diensten</h1>
        <p className="page-subtitle">Complete logistieke oplossingen op maat</p>
      </div>
    </section>

    <section className="services-section">
      <div className="container">
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card" style={{ animationDelay: `${index * 0.1}s`}}>
              <div className="service-icon-large">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button className="service-button">Meer Info <ArrowRight size={16} /></button>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const AboutPage = () => (
  <div className="page-content">
    <section className="page-hero">
      <div className="container">
        <h1 className="page-title">Wie Zijn Wij?</h1>
        <p className="page-subtitle">Het team achter CTRL-All</p>
      </div>
    </section>

    <section className="mission-section">
      <div className="container">
        <div className="mission-grid">
          <div className="mission-card">
            <h2>Onze Missie</h2>
            <p>Wij streven ernaar om de meest betrouwbare en innovatie logistieke partner te zijn voor bedrijven van elke omvang.
              Door te investeren in technologie en mensen, leveren we uitmuntende service die uw bedrijf vooruit helpt.
            </p>
          </div>
          <div className="mission-card">
            <h2>Onze Visie</h2>
            <p>
              Een toekomst waarin logistiek naadloss, duurzaam en efficiënt is.
              We geloven in continu verbetering en innovatie om onze klanten de beste oplossingen te bieden in een snel veranderende wereld.
            </p>
          </div>
        </div>
      </div>
    </section>
    
    <section className="team-section">
      <div className="container">
        <h2 className="section-title">Ons Team</h2>
        <div className="team-grid">
          {team.map((member, index) => (
            <div key={index} className="team-card" style={{ animationDelay: `${index * 0.1}s`}}>
              <div className="team-image">
                <img src={member.image} alt={member.name} />
              </div>
              <h3>{member.name}</h3>
              <p className="team-role">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const WhyPage = () => (
  <div className="page-content">
    <section className="page-hero">
      <div className="container">
        <h1 className="page-title">Waarom CTRL-All?</h1>
        <p className="page subtitle">Uw success is onze prioriteit</p>
     </div>
    </section>

    <section className="why-section">
      <div className="container">
        <div className="why-grid">
          {whyChooseUs.map((item, index) => (
            <div key={index} className="why-card" style={{ animationDelay: `${index * 0.1}s`}}>
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <div className="stats-section">
          <div className="stat-card">
            <h3>10,000+</h3>
            <p>Tevreden Klanten</p>
          </div>
          <div className="stat-card">
            <h3>150+</h3>
            <p>Landen Wereldwijd</p>
          </div>
          <div className="stat-card">
            <h3>99.8%</h3>
            <p>On-Time Delivery</p>
          </div>
          <div className="stat-card">
            <h3>24/7</h3>
            <p>Support</p>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const ContactPage = () =>  (
  <div className="page-content">
    <section className="page-hero">
      <div className="container">
        <h1 className="page-title">Contact</h1>
        <p className="page-subtitle">We horen graag van nu</p>
      </div>
    </section>

    <section className="contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-form-container">
            <h2>Stuur ons een bericht</h2>
            <form className="contact-form">
              <div className="form-group">
                <label>Naam</label>
                <input type="text" placeholder="Uw naam" />
              </div>
              <div className="form-group">
                <label>E-Mail</label>
                <input type="text" placeholder="Waar kunnen we u mee helpen?" />
              </div>
              <div className="form-group">
                <label>Bericht</label>
                <textarea rows="5" placeholder="Uw bericht..."></textarea>
              </div>
              <button type="button" className="submit-button">
                Verzenden <ArrowRight size={18} />
                </button>
              </form>
            </div>

            <div className="contact-info-container">
              <h2>Contactgegevens</h2>
              <div className="contact-info">
                <div className="info-item">
                  <MapPin size={24} />
                  <div>
                    <strong>Adres</strong>
                    <p>Logistiekweg 123<br />1234 AB Amsterdam</p>
                  </div>
                </div>
              </div>
              <div className="info-item">
                <Phone size={24} />
                <div>
                  <strong>Telefoon</strong>
                  <p>+31 (0)20 123 4567</p>
                </div>
              </div>
              <div className="info-item">
                <Mail size={24} />
                <div>
                  <strong>E-Mail</strong>
                  <p>info@ctrl-all.nl</p>
                </div>
              </div>
              <div className="info-item">
                <Clock size={24} />
                <div>
                  <strong>Openingstijden</strong>
                  <p>Ma-Vr: 08:00 - 18:00<br />Za-Zo: Op afspraak</p>
                </div>
              </div>
            </div>

            <div className="map-container">
              <img 
                src={mapLimburg}
                alt="Kaart van Limburg"
                className="location-map"
                />
            </div>
          </div>
        </div>
      </section>
    </div>
);

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      setIsLoggedIn(true);
      setCurrentPage('admin');
    }
  };

  return (
    <div className="page-content">
      <section className="login-section">
        <div className="login-container">
          <div className="login-card">
            <h1 className="login-title">CTRL-All Portal</h1>
            <p className="login-subtitle">Log in op uw account</p>
            <form onSubmit={handleLogin} className="login-form">
              <div className="form-group">
                <label>Gebruikersnaaam</label>
                <input 
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Wachtwoord</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
              <div className="form-options">
                <label className="checkbox-label">
                  <input type ="checkbox" />
                  <span> Onthoud mij</span>
                </label>
                <a href="#" className="forgot-password">Wachtwoord vergeten?</a>
              </div>
              <button type="submit" className="login-button">
                Inloggen
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

const AdminDashboard = () => (
  <div className="page-content">
    <section className="dashboard-section">
      <div className="container">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <button className="logout-button" onClick={() => {
            setIsLoggedIn(false);
            setCurrentPage('home');
          }}>
            Uitloggen
          </button>
        </div>

        <div className="dashboard-stats">
          <div className="dashboard-card">
            <h3>Actieve Zendingen</h3>
            <p className="dashboard-number">247</p>
            <span className="dashboard-change positive">+12% deze week</span>
          </div>
          <div className="dashboard-card">
            <h3>Nieuwe Orders</h3>
            <p className="dashboard-number">38</p>
            <span className="dashboard-change positive">+5% deze week</span>
          </div>
          <div className="dashboard-card">
            <h3>Opslagcapaciteit</h3>
            <p className="dashboard-number">78%</p>
            <span className="dashboard-change">Stabiel</span>
          </div>
          <div className="dashboard-card">
            <h3>Klanttevredenheid</h3>
            <p className="dashboard-number">9.4</p>
            <span className="dashboard-change positive">+0.3 deze maand</span>
          </div>
        </div>

        <div className="dashboard-tables">
          <div className="dashboard-table-card">
            <h3>Recente Orders</h3>
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Klant</th>
                  <th>Status</th>
                  <th>Datum</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>#ORD-2501</td>
                  <td>Bedrijf A</td>
                  <td><span className="status-badge in-transit">Onderweg</span></td>
                </tr>
                <tr>
                  <td>#ORD-2500</td>
                  <td>Bedrijf B</td>
                  <td><span className="status-badge delivered">Afgeleverd</span></td>
                  <td>09-12-2025</td>
                </tr>
                <tr>
                  <td>#ORD-2499</td>
                  <td>Bedrijf C</td>
                  <td><span className="status-badge processing">In behandeling</span></td>
                  <td>08-12-2025</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>               
);

const renderPage = () => {
  if (currentPage === 'admin' && !isLoggedIn) {
    setCurrentPage('login');
    return null;
  } 

  switch (currentPage) {
    case 'home': return <Homepage />;
    case 'services': return <ServicePage />;
    case 'about': return <AboutPage />;
    case 'why;': return <WhyPage />;
    case 'contact': return <ContactPage />;
    case 'login': return <LoginPage />;
    case 'admin': return <AdminDashboard />;
    default: return <Homepage />;
    }
  };
  
  return (
    <div className="website">
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">CTRL-ALL</div>
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
            {mobileMenuOpen} ? <X size={28} /> : <Menu size= {28} />
          </button>

          <ul className="nav-menu">
            {navigation.map((item) => (
              <li
                key={item.id}
                className={currentPage === item.id ? 'active' : ''}
                onClick={() => {
                  setCurrentPage(item.id);
                  setMobileMenuOpen(false)
                }}
              >
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main>
        {renderPage()}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">CTRL-ALL</div>
          <p className="footer-text"> Uw betrouwbare partner in logistiek en transport sinds 1997</p>
          <div className="footer-links">
            <a href="#" onClick={(e) => {e.preventDefault(); setCurrentPage('home'); }}>Home</a>
            <a href="#" onClick={(e) => {e.preventDefault(); setCurrentPage('services'); }}>Diensten</a>
            <a href="#" onClick={(e) => {e.preventDefault(); setCurrentPage('about'); }}>Over ons</a>
            <a href="#" onClick={(e) => {e.preventDefault(); setCurrentPage('contact'); }}>Contact</a>  
            </div>
            <div className="footer-bottom">
               {new Date().getFullYear()} CTRL-ALL. Alle rechten voorbehouden.
              </div>
            </div>
          </footer>
        </div>
      );
    }  









        
      

     

         





  