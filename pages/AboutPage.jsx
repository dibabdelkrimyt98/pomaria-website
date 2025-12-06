
const AboutPage = () => {
  return (
    <div className="about-page">
      <div className="container">
        <h1>Notre Histoire et Notre Expertise</h1>
        
        <section className="about-section">
          <p>
            EURL POMARIA fondée à Sidi Bel Abbès, spécialisée dans la fabrication professionnelle de cartons.
            Notre entreprise s'engage à fournir des solutions d'emballage de qualité supérieure.
          </p>
        </section>

        <section className="expertise-section">
          <h2>Notre Expertise</h2>
          <p>
            EURL POMARIA se spécialise dans la livraison de dessins par un carton corrugé avec différentes 
            modalités d'emballage corrugé pour répondre aux besoins du marché.
          </p>
          <p>
            Nous sommes convaincus de l'importance de la qualité dans les emballages et nous nous engageons 
            à fournir des produits qui répondent aux plus hauts standards.
          </p>
        </section>

        <section className="values-section">
          <div className="values-grid">
            <div className="value-card">
              <h3>Expertise Reconnue</h3>
              <p>Des années d'expérience dans l'industrie de l'emballage carton</p>
            </div>
            <div className="value-card">
              <h3>Engagement Local</h3>
              <p>Support à l'économie locale et développement régional</p>
            </div>
            <div className="value-card">
              <h3>Innovation Continue</h3>
              <p>Recherche constante de nouvelles solutions d'emballage</p>
            </div>
          </div>
        </section>

        <section className="engagement-section">
          <h2>Notre Engagement</h2>
          <p>
            POMARIA s'engage à promouvoir l'utilisation des cartons corrugés de qualité, 
            avec un engagement local et une attention particulière aux aspects financiers 
            tout en maintenant la qualité du carton corrugé.
          </p>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;