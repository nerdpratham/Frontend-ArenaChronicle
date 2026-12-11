import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";

function App() {
  const path = window.location.pathname.replace(/\/$/, "");

  return path === "/login" ? <LoginPage /> : <LandingPage />;
}

export default App;
