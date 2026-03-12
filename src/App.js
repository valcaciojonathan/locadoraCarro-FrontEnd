import { useState } from "react";
import Login from "./Login";
import Carros from "./Carros";
import Menu from "./Menu";
function App() {
// Estado que controla se o usuário está logado
const [logado, setLogado] = useState(false);
// Se NÃO estiver logado → mostra a tela de login
if (!logado) {
return <Login onLogin={() => setLogado(true)} />;
}
// Se estiver logado → mostra o sistema
return (
<>
{/* Menu superior com botão de logout */}
<Menu onLogout={() => setLogado(false)} />
{/* Conteúdo principal */}
<Carros />
</>
);
}
export default App;