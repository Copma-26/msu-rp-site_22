import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Orijinal siteyi yükle
    const script = document.createElement("script");
    script.src = "/assets/index-DGxw8nKI.js";
    script.type = "module";
    script.crossOrigin = "anonymous";
    document.body.appendChild(script);
  }, []);

  return (
    <div id="root" className="w-full">
      {/* Orijinal React uygulaması buraya yükleniyor */}
    </div>
  );
}
