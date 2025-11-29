export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <main className="container mx-auto px-4 py-16">
        <div className="text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
            True Blueprint Beds
          </h1>
          <p className="text-2xl md:text-3xl text-gray-700">
            Compra noches, viaja por Colombia
          </p>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            WiFi y seguridad verificados para nómadas digitales
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <a
              href="/propiedades"
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Explorar Ciudades
            </a>
            <a
              href="/login"
              className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Iniciar Sesión / Registrarme
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16 text-left">
            <div className="p-6 bg-white rounded-lg shadow-md">
              <div className="text-3xl mb-4">📶</div>
              <h3 className="text-xl font-semibold mb-2">WiFi Verificado</h3>
              <p className="text-gray-600">
                Velocidades medidas y confirmadas para trabajar sin interrupciones
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md">
              <div className="text-3xl mb-4">🔒</div>
              <h3 className="text-xl font-semibold mb-2">Seguridad Alta</h3>
              <p className="text-gray-600">
                Edificios y áreas verificadas por nuestros embajadores
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-md">
              <div className="text-3xl mb-4">💰</div>
              <h3 className="text-xl font-semibold mb-2">Precio Único</h3>
              <p className="text-gray-600">
                Mismo precio por noche en todo Colombia, sin sorpresas
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
