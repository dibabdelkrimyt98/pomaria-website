import ContactForm from '../components/ContactForm';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <div className="container">
        <div className="contact-content">
          <div className="contact-form-section">
            <h1>Contactez-nous pour Vos Projets</h1>
            <ContactForm />
          </div>

          <div className="contact-info-section">
            <div className="contact-details">
              <h2>Informations de Contact</h2>
              
              <div className="contact-item">
                <h3>Adresse</h3>
                <p>Zone industrielle, Sidi Bel Abbès, Algérie</p>
              </div>

              <div className="contact-item">
                <h3>Téléphone</h3>
                <p>+213 XX XX XX</p>
              </div>

              <div className="contact-item">
                <h3>Email</h3>
                <p>contact@pomaria-dz.com</p>
              </div>

              <div className="contact-item">
                <h3>Horaires d'ouverture</h3>
                <p>Lundi - Vendredi: 8h00 - 17h00</p>
                <p>Samedi: 8h00 - 12h00</p>
              </div>
            </div>

            <div className="location-info">
              <h3>Localisation</h3>
              <p>Nous sommes situés dans la zone industrielle de Sidi Bel Abbès, facilement accessible pour nos clients.</p>
              {/* Google Maps integration would go here */}
              <div className="map-placeholder">
                <p>Carte de localisation - Sidi Bel Abbès</p>
                <p style={{ fontSize: '0.9em', color: '#666' }}>Intégration Google Maps</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;