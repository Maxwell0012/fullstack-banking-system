import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';
import bankLogo from './assets/logo.png';

import promoImg1 from './assets/promotions/promo1.png';
import promoImg2 from './assets/promotions/promo2.png';
import promoImg3 from './assets/promotions/promo3.png';
import promoImg4 from './assets/promotions/promo4.png';
import promoImg5 from './assets/promotions/promo5.png';

const promotions = [
    { 
        message: "Open a new savings account today and enjoy a 5% introductory interest rate!", 
        image: promoImg1 
    },
    { 
        message: "Get 10% cashback on all credit card purchases this holiday season.", 
        image: promoImg2 
    },
    { 
        message: "Planning a trip? Get a personal loan with rates as low as 8%.", 
        image: promoImg3 
    },
    { 
        message: "Secure your future! Invest in mutual funds with JLM Bank and watch your wealth grow.", 
        image: promoImg4 
    },
    { 
        message: "Experience seamless international transactions with JLM Bank's global debit card.", 
        image: promoImg5 
    },
    { 
        message: "Refer a friend to JLM Bank and get ₹500 credited directly to your account!", 
        image: promoImg1 
    }
];

function HomePage() {
    const [currentAd, setCurrentAd] = useState(0);
    const [isScrolled, setIsScrolled] = useState(false);
    const [visibleElements, setVisibleElements] = useState(new Set());

   
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
            
            
            const elements = document.querySelectorAll('.scroll-animate');
            elements.forEach((element, index) => {
                const elementTop = element.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                
                if (elementTop < windowHeight * 0.8) {
                    setVisibleElements(prev => new Set(prev).add(index));
                }
            });
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Check initial state

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Auto-advance promotions
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentAd((prevAd) => (prevAd + 1) % promotions.length);
        }, 5000); // Change ad every 5 seconds

        return () => clearInterval(interval);
    }, []);

    // Handle promotion indicator click
    const handleIndicatorClick = (index) => {
        setCurrentAd(index);
    };

    // Handle smooth scrolling for anchor links
    const handleSmoothScroll = (e, targetId) => {
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    return (
        <div className="homepage fade-in">
            <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
                <div className="logo">
                    <img src={bankLogo} alt="JLM Bank Logo" />
                    <span className="logo-text">JLM Bank</span>
                </div>
                <nav className="navigation">
                    <Link to="/login" className="nav-button">Login</Link>
                    <Link to="/register" className="nav-button">Register</Link>
                </nav>
            </header>

            <section className="hero-section">
                <div className="hero-content">
                    <h1>Welcome to JLM Bank</h1>
                    <p>Your future, secured with cutting-edge technology and unwavering trust.</p>
                    <div className="cta-buttons">
                        <Link to="/register" className="cta-button primary">Get Started</Link>
                        <a 
                            href="#features" 
                            className="cta-button secondary"
                            onClick={(e) => handleSmoothScroll(e, '#features')}
                        >
                            Learn More
                        </a>
                    </div>
                </div>
            </section>

            <section className="promotions-section">
                <h2>Live Offers</h2>
                <div className="promotion-card">
                    <img 
                        src={promotions[currentAd].image} 
                        alt="Promotional Offer" 
                        className="ad-image" 
                    />
                    <div className="promotion-text">
                        <p>{promotions[currentAd].message}</p>
                    </div>
                </div>
                <div className="promo-indicator">
                    {promotions.map((_, index) => (
                        <div
                            key={index}
                            className={`indicator-dot ${index === currentAd ? 'active' : ''}`}
                            onClick={() => handleIndicatorClick(index)}
                        />
                    ))}
                </div>
            </section>

            <section className="features-section" id="features">
                <h2>What Makes Us Unique?</h2>
                <div className="features-grid">
                    <div className={`feature-card scroll-animate ${visibleElements.has(0) ? 'in-view' : ''}`}>
                        <span className="feature-icon">🎤</span>
                        <h3>Voice-Controlled Transactions</h3>
                        <p>Perform transactions securely with just your voice. Experience the future of banking with our advanced voice recognition technology.</p>
                    </div>
                    <div className={`feature-card scroll-animate ${visibleElements.has(1) ? 'in-view' : ''}`}>
                        <span className="feature-icon">👻</span>
                        <h3>Shadow Mode</h3>
                        <p>A safe and controlled banking environment for teens, with customizable restrictions and parental oversight features.</p>
                    </div>
                    <div className={`feature-card scroll-animate ${visibleElements.has(2) ? 'in-view' : ''}`}>
                        <span className="feature-icon">🔒</span>
                        <h3>Top-Tier Security</h3>
                        <p>We use cutting-edge technology, including behavioral biometrics and AI-powered fraud detection, to protect your assets.</p>
                        <span className="badge">Prototype Feature</span>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default HomePage;