
const ProductsPage = () => {
  const products = [
    {
      id: 1,
      title: "Caisses Américaines Standard",
      description: "Caisses américaines standard en carton adaptées à divers besoins d'emballage industriel et commercial.",
      icon: "📦"
    },
    {
      id: 2,
      title: "Découpes Spéciales et Personnalisées",
      description: "Découpes spéciales personnalisées selon vos spécifications exactes pour des solutions sur mesure.",
      icon: "✂️"
    },
    {
      id: 3,
      title: "Plaques et Rouleaux de Carton",
      description: "Plaques et rouleaux de carton double cannelure pour vos applications spécifiques et besoins variés.",
      icon: "📄"
    },
    {
      id: 4,
      title: "Emballages pour l'Agroalimentaire",
      description: "Emballages spécialisés et sécurisés pour le secteur agroalimentaire et conservation des fruits frais.",
      icon: "🍎"
    },
    {
      id: 5,
      title: "Solutions de Calage et Protection",
      description: "Solutions innovantes de calage et protection pour sécuriser vos produits lors du transport.",
      icon: "🛡️"
    }
  ];

  return (
    <div className="products-page fade-in py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Nos Solutions d'Emballage Carton
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez notre gamme complète de solutions d'emballage adaptées à tous vos besoins
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="card-hover bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden group"
            >
              <div className="p-8">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-4xl">{product.icon}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors">
                  {product.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {product.description}
                </p>
                <button className="text-blue-600 font-semibold hover:text-blue-800 transition-colors flex items-center">
                  Voir les détails
                  <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Notre Approche</h2>
            <p className="text-lg text-gray-700 mb-6">
              Chez POMARIA, nous combinons expertise technique et créativité pour offrir des solutions 
              d'emballage adaptées à vos besoins spécifiques. Chaque produit est conçu avec précision 
              pour assurer protection optimale, durabilité et satisfaction client.
            </p>
            <p className="text-lg text-gray-700">
              Notre engagement envers la qualité et l'innovation nous permet de rester à la pointe 
              des solutions d'emballage en carton en Algérie.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;