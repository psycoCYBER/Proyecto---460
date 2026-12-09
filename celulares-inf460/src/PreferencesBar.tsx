export type Lang = "es" | "en";
export type FontType = "sans" | "serif" | "mono";
export type FontSizeType = "small" | "medium" | "normal" | "large" | "xlarge";
export type ColorScheme = "light" | "dark" | "warm";

interface PreferencesBarProps {
  lang: Lang;
  setLang: (val: Lang) => void;
  fontType: FontType;
  setFontType: (val: FontType) => void;
  fontSize: FontSizeType;
  setFontSize: (val: FontSizeType) => void;
  colorScheme: ColorScheme;
  setColorScheme: (val: ColorScheme) => void;
}

function PreferencesBar({
  lang,
  setLang,
  fontType,
  setFontType,
  fontSize,
  setFontSize,
  colorScheme,
  setColorScheme,
}: PreferencesBarProps) {
  const isEs = lang === "es";

  return (
    <div className="prefs-bar">
      <div>
        <span>{isEs ? "Idioma: " : "Language: "}</span>
        <button
          type="button"
          onClick={() => setLang("es")}
          style={{ fontWeight: lang === "es" ? "bold" : "normal" }}
        >
          ES
        </button>
        <button
          type="button"
          onClick={() => setLang("en")}
          style={{
            marginLeft: "4px",
            fontWeight: lang === "en" ? "bold" : "normal",
          }}
        >
          EN
        </button>
      </div>

      <div>
        <label htmlFor="fontSelect">{isEs ? "Fuente: " : "Font: "}</label>
        <select
          id="fontSelect"
          value={fontType}
          onChange={(e) => setFontType(e.target.value as FontType)}
        >
          <option value="sans">Sans-Serif</option>
          <option value="serif">Serif</option>
          <option value="mono">Monospace</option>
        </select>
      </div>

      <div>
        <label htmlFor="sizeSelect">{isEs ? "Tamaño: " : "Size: "}</label>
        <select
          id="sizeSelect"
          value={fontSize}
          onChange={(e) => setFontSize(e.target.value as FontSizeType)}
        >
          <option value="small">{isEs ? "Pequeño" : "Small"}</option>
          <option value="medium">{isEs ? "Medio" : "Medium"}</option>
          <option value="normal">{isEs ? "Normal" : "Normal"}</option>
          <option value="large">{isEs ? "Grande" : "Large"}</option>
          <option value="xlarge">{isEs ? "Extragrande" : "Extra Large"}</option>
        </select>
      </div>

      <div>
        <span>{isEs ? "Colores: " : "Colors: "}</span>
        <button
          type="button"
          onClick={() => setColorScheme("light")}
          style={{ fontWeight: colorScheme === "light" ? "bold" : "normal" }}
        >
          {isEs ? "Claro" : "Light"}
        </button>
        <button
          type="button"
          onClick={() => setColorScheme("dark")}
          style={{
            marginLeft: "4px",
            fontWeight: colorScheme === "dark" ? "bold" : "normal",
          }}
        >
          {isEs ? "Oscuro" : "Dark"}
        </button>
        <button
          type="button"
          onClick={() => setColorScheme("warm")}
          style={{
            marginLeft: "4px",
            fontWeight: colorScheme === "warm" ? "bold" : "normal",
          }}
        >
          {isEs ? "Ámbar" : "Amber"}
        </button>
      </div>
    </div>
  );
}

export default PreferencesBar;