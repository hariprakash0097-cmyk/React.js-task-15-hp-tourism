import React, { useState, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

const AppConfigContext = createContext();

const Header = () => {
  const navStyle = {
    display: 'flex', justifyContent: 'space-between', padding: '15px 80px',
    backgroundColor: '#003580', alignItems: 'center', color: 'white', position: 'sticky', top: 0, zIndex: 1000
  };
  const linkStyle = { color: '#ffffff', textDecoration: 'none', fontWeight: '500', fontSize: '14px', textTransform: 'uppercase' };

  return (
    <nav style={navStyle}>
      <h2 style={{ margin: 0, letterSpacing: '1px' }}>HP TOURISM</h2>
      <div style={{ display: 'flex', gap: '30px' }}>
        <Link to="/" style={linkStyle}>Home</Link>
        <Link to="/about" style={linkStyle}>About</Link>
        <Link to="/services" style={linkStyle}>Destinations</Link>
        <Link to="/contact" style={linkStyle}>Contact</Link>
        <Link to="/profile" style={linkStyle}>Profile</Link>
      </div>
    </nav>
  );
};

const Home = () => (
  <div style={{ textAlign: 'center' }}>
    <div style={{ 
      height: '90vh', 
      backgroundImage: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url("https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80")', 
      backgroundSize: 'cover', backgroundPosition: 'center',
      display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: 'white'
    }}>
      <h1 style={{ fontSize: '56px', marginBottom: '10px', fontWeight: '700' }}>Explore The World With Us</h1>
      <p style={{ fontSize: '22px', fontWeight: '300' }}>Premium International Travel Services</p>
      <button style={{ marginTop: '30px', padding: '18px 50px', fontSize: '18px', backgroundColor: '#0071c2', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: '600' }}>Explore Now</button>
    </div>
  </div>
);

const About = () => (
  <div style={{ padding: '100px 15%', lineHeight: '1.8', minHeight: '60vh', color: '#333' }}>
    <h2 style={{ color: '#003580', fontSize: '32px' }}>About HP Tourism</h2>
    <hr style={{ width: '50px', margin: '20px 0', borderColor: '#0071c2' }} />
    <p style={{ fontSize: '19px', color: '#555' }}>
      HP Tourism is a premier international travel consultancy. We specialize in luxury holiday packages across the United Kingdom and Europe, ensuring every journey is memorable and seamless.
    </p>
  </div>
);

const Destinations = () => {
  const packages = [
    { id: 1, place: 'London', country: 'United Kingdom', price: '₹1,25,000', img: 'https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?auto=format&fit=crop&w=400&q=80' },
    { id: 2, place: 'Paris', country: 'France', price: '₹1,45,000', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80' },
    { id: 3, place: 'Scotland', country: 'United Kingdom', price: '₹1,60,000', img: 'https://images.unsplash.com/photo-1506377295352-e3154d43ea9e?auto=format&fit=crop&w=400&q=80' },
    { id: 4, place: 'Germany', country: 'Europe', price: '₹1,15,000', img: 'https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=400&q=80' }
  ];

  return (
    <div style={{ padding: '80px 60px', backgroundColor: '#f5f7fa' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '50px', color: '#003580' }}>Destinations</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
        {packages.map(pkg => (
          <div key={pkg.id} style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
            <img src={pkg.img} alt={pkg.place} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
            <div style={{ padding: '25px' }}>
              <h3 style={{ margin: '0' }}>{pkg.place}</h3>
              <p style={{ color: '#777', margin: '10px 0' }}>{pkg.country}</p>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#003580' }}>{pkg.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Contact = () => {
  const phone = "9876543210"; 
  const masked = phone.substring(0, 5) + "***"; 

  return (
    <div style={{ padding: '100px 20px', textAlign: 'center', minHeight: '60vh' }}>
      <h2 style={{ color: '#003580' }}>Contact</h2>
      <div style={{ marginTop: '50px', padding: '50px', backgroundColor: '#f9f9f9', display: 'inline-block', borderRadius: '8px', textAlign: 'left', minWidth: '400px' }}>
        <p style={{ marginBottom: '15px' }}><strong>Location:</strong> Coimbatore, Tamil Nadu.</p>
        <p style={{ marginBottom: '15px' }}><strong>Phone:</strong> {masked}</p>
        <p><strong>Email:</strong> bookings@hptourism.com</p>
      </div>
    </div>
  );
};

const Profile = () => {
  const { theme, setTheme } = useContext(AppConfigContext);
  return (
    <div style={{ padding: '100px', textAlign: 'center' }}>
      <h2 style={{ color: '#003580' }}>Profile</h2>
      <div style={{ margin: '40px auto', padding: '40px', border: '1px solid #eee', maxWidth: '400px', borderRadius: '10px' }}>
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} style={{ padding: '10px 25px', cursor: 'pointer' }}>
          Switch Mode
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [theme, setTheme] = useState('light');
  
  return (
    <AppConfigContext.Provider value={{ theme, setTheme }}>
      <Router>
        <div style={{ fontFamily: 'Arial, sans-serif', color: '#333' }}>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Destinations />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
          <footer style={{ padding: '30px', textAlign: 'center', backgroundColor: '#003580', color: 'white' }}>
            <p style={{ margin: 0, fontSize: '14px', opacity: '0.8' }}>&copy; 2026 HP Tourism. Coimbatore, Tamil Nadu.</p>
          </footer>
        </div>
      </Router>
    </AppConfigContext.Provider>
  );
}