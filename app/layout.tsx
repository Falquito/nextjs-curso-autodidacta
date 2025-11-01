
import "./globals.css";
import { inter } from "@/ui/fonts";
import { PrimeReactProvider } from 'primereact/api';
import "primereact/resources/themes/lara-light-indigo/theme.css"; // Elige tu tema
import "primereact/resources/primereact.min.css";
import { Providers } from "./providers";
import NavBar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} antialiased`}
      >

        <Providers>
          <div className="min-h-lvh bg-amber-200 flex flex-col">
            
            <NavBar></NavBar>

            {/* Envuelve a {children} en <main> y aplícale "flex-1".
              Esta es la clave: "flex-1" le dice que crezca y ocupe
              todo el espacio disponible.
            */}
            <main className="flex-1">
              {children}
            </main>

            <Footer></Footer>

          </div>
        </Providers>
       
      </body>
    </html>
  );
}
