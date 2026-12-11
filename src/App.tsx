import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";

function App({ isLogin = false }: { isLogin?: boolean }) {
  return isLogin ? <LoginPage /> : <LandingPage />;
}

export default App;
