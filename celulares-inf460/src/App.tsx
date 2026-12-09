import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PreferencesBar, {
  type ColorScheme,
  type FontSizeType,
  type FontType,
  type Lang,
} from "./PreferencesBar";
import Header from "./Header";
import Footer from "./Footer";
import HomeBanner from "./HomeBanner";
import PhoneCatalog from "./PhoneCatalog";
import type { Phone } from "./PhoneCatalog";
import PhoneForm from "./PhoneForm";
import StoreMap from "./StoreMap";
import ApiPhones from "./ApiPhones";

const INITIAL_PHONES: Phone[] = [
  {
    id: 1,
    brand: "Samsung",
    model: "Galaxy S24",
    price: 899,
    specs: '6.2" FHD+, 256GB, 4000 mAh',
    image:
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    brand: "Xiaomi",
    model: "Redmi Note 13 Pro",
    price: 320,
    specs: '6.67" AMOLED, 200MP, 5000 mAh',
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    brand: "Apple",
    model: "iPhone 15",
    price: 799,
    specs: '6.1" Super Retina XDR, 128GB, A16 Bionic',
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    brand: "Motorola",
    model: "Edge 40 Neo",
    price: 390,
    specs: '6.55" pOLED 144Hz, 256GB, 5000 mAh',
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    brand: "Google",
    model: "Pixel 8",
    price: 699,
    specs: '6.2" Actua OLED, 128GB, Tensor G3',
    image:
      "https://images.unsplash.com/photo-1598965402089-897ce52e8355?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    brand: "OnePlus",
    model: "12R",
    price: 549,
    specs: '6.78" AMOLED, 256GB, 5500 mAh',
    image:
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80",
  },
];

const FONT_FAMILIES: Record<FontType, string> = {
  sans: "Arial, Helvetica, sans-serif",
  serif: "Georgia, 'Times New Roman', serif",
  mono: "'Courier New', Courier, monospace",
};

const FONT_SIZES: Record<FontSizeType, string> = {
  small: "13px",
  medium: "15px",
  normal: "16px",
  large: "19px",
  xlarge: "22px",
};

const COLOR_THEMES: Record<ColorScheme, { bg: string; color: string }> = {
  light: { bg: "#ffffff", color: "#111827" },
  dark: { bg: "#111827", color: "#f9fafb" },
  warm: { bg: "#fef3c7", color: "#451a03" },
};

function App() {
  const [phones, setPhones] = useState<Phone[]>(INITIAL_PHONES);
  const [lang, setLang] = useState<Lang>("es");
  const [fontType, setFontType] = useState<FontType>("sans");
  const [fontSize, setFontSize] = useState<FontSizeType>("normal");
  const [colorScheme, setColorScheme] = useState<ColorScheme>("light");

  const handleAddPhone = (newPhone: Phone) => {
    setPhones((prev) => [newPhone, ...prev]);
  };

  const currentColors = COLOR_THEMES[colorScheme];

  return (
    <BrowserRouter>
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: currentColors.bg,
          color: currentColors.color,
          fontFamily: FONT_FAMILIES[fontType],
          fontSize: FONT_SIZES[fontSize],
        }}
      >
        <PreferencesBar
          lang={lang}
          setLang={setLang}
          fontType={fontType}
          setFontType={setFontType}
          fontSize={fontSize}
          setFontSize={setFontSize}
          colorScheme={colorScheme}
          setColorScheme={setColorScheme}
        />

        <Header
          title={
            lang === "es"
              ? "Tienda de Celulares - INF460"
              : "Cell Phone Store - INF460"
          }
          lang={lang}
        />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <HomeBanner lang={lang} />
                <PhoneCatalog phones={phones} />
              </>
            }
          />
          <Route path="/catalogo" element={<PhoneCatalog phones={phones} />} />
          <Route
            path="/registro"
            element={
              <>
                <PhoneForm onAddPhone={handleAddPhone} />
                <PhoneCatalog phones={phones} />
              </>
            }
          />
          <Route path="/ubicacion" element={<StoreMap />} />
          <Route path="/api" element={<ApiPhones />} />
        </Routes>

        <Footer message="Proyecto INF460 - Desarrollo Web Front-End" />
      </div>
    </BrowserRouter>
  );
}

export default App;