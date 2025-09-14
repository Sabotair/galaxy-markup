import "./App.scss";

import { MainLayout } from "./components/layouts/MainLayout/MainLayout";
import { HeroSection } from "./components/sections/HeroSection/HeroSection";
import { OfferSection } from "./components/sections/OfferSection/OfferSection";
import { InfoSection } from "./components/sections/InfoSection/InfoSection";

function App() {
  return (
    <div className="App">
      <MainLayout>
        <HeroSection />
        <OfferSection />
        <InfoSection />
      </MainLayout>
    </div>
  );
}

export default App;
