import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import HardFactsPage from './pages/HardFactsPage';
import HowItWorksPage from './pages/HowItWorksPage';
import PricingPage from './pages/PricingPage';
import FAQPage from './pages/FAQPage';
import BookDemoPage from './pages/BookDemoPage';
import RoiCalculatorPage from './pages/RoiCalculatorPage';
import LegalPage from './pages/LegalPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hard-facts" element={<HardFactsPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/book-demo" element={<BookDemoPage />} />
          <Route path="/roi-calculator" element={<RoiCalculatorPage />} />
          <Route path="/legal" element={<LegalPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
