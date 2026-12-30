import { useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Invite from "./components/Invite.jsx";
import HelpPanel from "./components/HelpPanel.jsx";
import { ThemeProvider } from "./components/Theme.jsx";
import { ToastProvider } from "./components/Toast.jsx";
import useScrollToPlace from "./hooks/useScrollToPlace.js";
import HomePage from "./pages/HomePage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import NewsPage from "./pages/NewsPage.jsx";
import JobsPage from "./pages/JobsPage.jsx";
import PolicyPage from "./pages/PolicyPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

// Khung chung của mọi trang. Chỉ phần <Routes> thay đổi khi chuyển trang.
export default function App() {
  const main = useRef(null);
  const { pathname } = useLocation();
  useScrollToPlace();

  return (
    <ThemeProvider>
      <ToastProvider>
        <a
          className="skip"
          href="#noi-dung"
          onClick={(e) => {
            e.preventDefault();
            main.current.focus();
            main.current.scrollIntoView();
          }}
        >
          Tới nội dung chính
        </a>
        <Header />
        <main id="noi-dung" ref={main} tabIndex={-1}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/san-pham" element={<ProductsPage />} />
            <Route path="/tin-tuc" element={<NewsPage />} />
            <Route path="/tuyen-dung" element={<JobsPage />} />
            <Route path="/chinh-sach" element={<PolicyPage />} />
            <Route path="/lien-he" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        {pathname !== "/lien-he" && <Invite />}
        <Footer />
        <HelpPanel />
      </ToastProvider>
    </ThemeProvider>
  );
}
