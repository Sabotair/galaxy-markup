import { Header } from "../../sections/Header/Header";
import { Footer } from "../../sections/Footer/Footer";

export const MainLayout = ({ children }) => {
  return (
    <div className="main-layout">
      <Header />
      <main className="main-layout__main">{children}</main>
      <Footer />
    </div>
  );
};
