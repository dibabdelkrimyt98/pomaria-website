
import { Link } from 'react-router-dom';

const HomePage = () => {
  const features = [
    {
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
        </svg>
      ),
      title: "Fabrication Locale",
      description: "Production locale à Sidi Bel Abbès pour répondre rapidement aux besoins du marché algérien."
    },
    {
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
        </svg>
      ),
      title: "Qualité Certifiée",
      description: "Normes de qualité strictes pour des emballages fiables et durables répondant aux plus hauts standards."
    },
    {
      icon: (
        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
        </svg>
      ),
      title: "Solutions Écologiques",
      description: "Matériaux recyclables et respectueux de l'environnement pour un développement durable."
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Banner Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center bg-gray-900">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1608500218866-7865c6b8c813?q=80&w=2070&auto=format&fit=crop')"
          }}
        ></div>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80"></div>
        
        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            L'Excellence de l'Emballage Carton à Sidi Bel Abbès
          </h1>
          
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed">
            Transformation sur mesure, solutions robustes et durables pour tous vos besoins industriels et commerciaux en Algérie.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <Link 
              to="/products" 
              className="bg-[#F97316] hover:bg-[#EA580C] text-white px-8 py-4 rounded-full font-bold text-lg transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Découvrir nos Produits
            </Link>
            <Link 
              to="/about" 
              className="bg-white/10 backdrop-blur-sm border-2 border-white/30 hover:border-white/40 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/15 transform hover:scale-105 transition-all duration-300"
            >
              Qui sommes-nous ?
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Icons Row */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-full">
                  <div className="text-[#F97316]">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 text-center mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Des Solutions Sur Mesure
                </h2>
                <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                  Chez POMARIA, nous concevons et fabriquons des emballages en carton adaptés à vos besoins spécifiques. 
                  Notre expertise nous permet de proposer des solutions innovantes pour la protection et le transport de vos produits.
                </p>
                <ul className="space-y-4">
                  {[
                    'Étude personnalisée de vos besoins',
                    'Conception technique précise',
                    'Prototypes et tests de validation',
                    'Production en série avec contrôle qualité'
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-700">
                      <div className="w-2 h-2 bg-[#F97316] rounded-full"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-6 border-r border-gray-100">
                    <div className="text-3xl md:text-4xl font-bold text-[#F97316] mb-2">150+</div>
                    <div className="text-gray-600 font-medium">Clients Satisfaits</div>
                  </div>
                  <div className="text-center p-6 border-r border-gray-100">
                    <div className="text-3xl md:text-4xl font-bold text-[#F97316] mb-2">10k+</div>
                    <div className="text-gray-600 font-medium">Produits Livrés</div>
                  </div>
                  <div className="text-center p-6">
                    <div className="text-3xl md:text-4xl font-bold text-[#F97316] mb-2">15+</div>
                    <div className="text-gray-600 font-medium">Années d'Expérience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;