const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* min-h-screen: ocupa p mínimo da altura da tela inteira
            bg-gray-100: cor de fundo cinza claro
            flex e flex-col: layout principal em coluna (cabeçalho em cima, conteúdo em baixo) */}
      {/* Cabeçalho */}
      <header className="bg-blue-600 text-white p-4 flex justify-between items-center shadow">
        {/* bg-blue-600: cor de fundo azul escuro
        text-white: cor do texto branca
        p-4: padding de 16px
        flex: ativa o flexbox
        justify-between: separa a logo e o menu nos extremos
        items-center: centraliza verticalmente os itens
        shadow: adiciona sombra ao cabeçalho */}
        <h1 className="text-2xl font-bold">Painel Administrativo</h1>
        {/* text-2xl: tamanho do texto, neste caso, 2x maior que o normal
        font-bold: texto em negrito */}
        <nav className="flex gap-4">
          <a href="" className="hover:underline">
            Início
          </a>
          <a href="" className="hover:underline">
            Usuários
          </a>
          <a href="" className="hover:underline">
            Relatórios
          </a>
        </nav>
      </header>

      {/* Layoult com menu lateral e o conteúdo principal */}
      <div className="flex flex-1">
        {/* flex: cria um layout em linha
        flex-1: ocupa todo o espaço disponível abaixo do cabeçalho */}
        {/* Menu Lateral */}
        <aside className="w-64 bg-white p-6 border-r hidden md:block">
          {/* w-64: larguta fixa do menu lateral
            bg-white: cor de fundo branca 
            p-6: padding de 24px
            border-r: cria a borda direita
            hidden md:block: escondido no mobile, visível em telas médias para cima */}
          <ul className="space-y-4">
            {/* space-y-4: espaçamento vertical entre os itens da lista não ordenada */}
            <li>
              <a href="" className="block p-2 rounded hover:bg-gray-100">
                Dashboard
              </a>
            </li>
            <li>
              <a href="" className="block p-2 rounded hover:bg-gray-100">
                Clientes
              </a>
            </li>
            <li>
              <a href="" className="block p-2 rounded hover:bg-gray-100">
                Configurações
              </a>
            </li>
          </ul>
        </aside>
        {/* Conteúdo Principal */}
        <main className="flex-1 p-6">
          <h2 className="text-xl font-semibold mb-6">Resumo</h2>
          {/* Grid de Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* grid: ativa o layout em grid
            grid-cols-1: serve para telas pequenas. Apenas um coluna
            md:grid-cols-2: para telas médias. Apenas duas colunas
            lg:grid-cols-3: para telas grandes. Três colunas */}
            {/* Card 1 */}
            <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-lg font-bold mb:2">Usuários Ativos</h3>
              <p className="text-gray-600">1.245</p>
            </div>
            {/* Card 2 */}
            <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-lg font-bold mb:2">Novos Clientes</h3>
              <p className="text-gray-600">Esse mês: 320</p>
            </div>
            {/* Card 3 */}
            <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
              <h3 className="text-lg font-bold mb:2">Vendas</h3>
              <p className="text-gray-600">45.800</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
