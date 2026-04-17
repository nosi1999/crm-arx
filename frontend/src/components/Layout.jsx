import { useNavigate, Outlet } from 'react-router-dom';

export default function Layout() {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-bold text-blue-600">CRM ARX</h1>
            <div className="flex gap-6">
              <button
                onClick={() => navigate('/')}
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                Dashboard
              </button>
              <button
                onClick={() => navigate('/leads')}
                className="text-gray-700 hover:text-blue-600 font-medium"
              >
                Leads
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-sm">
              <p className="text-gray-600">Bem-vindo</p>
              <p className="font-semibold text-gray-800">{usuario.nome}</p>
            </div>
            <button
              onClick={handleLogout}
              className="text-red-600 hover:text-red-800 font-medium"
            >
              Sair
            </button>
          </div>
        </div>
      </nav>

      {/* Conteúdo */}
      <main>
        <Outlet />
      </main>
    </div>
  );
}
