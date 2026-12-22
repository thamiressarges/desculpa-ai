function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">
          <span className="text-xl font-semibold tracking-tight">DesculpaAI</span>
          <nav className="flex items-center gap-6">
            <a href="/" className="text-gray-600 hover:text-gray-900 transition-colors">Home</a>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">DesculpaAI</h1>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Gerador de desculpas criativas, contextuais e convincentes via IA.
        </p>
        <button className="bg-indigo-600 text-white px-8 py-4 text-lg font-medium rounded-md hover:bg-indigo-700 disabled:bg-indigo-200 disabled:cursor-not-allowed transition-colors">Começar</button>
      </main>
    </div>
  )
}

export default Home
