import Navbar from "@/Components/Navbar"; 
import Footer from "@/Components/Footer";
import "./globals.css"; 

const Layout = ({children}) => {
   return (
    <html lang="ru">
      <body className="antialiased flex flex-col min-h-screen">
        <Navbar />
        <main className="grow pt-32 px-6">
          {children}
        </main>   
        <Footer />
      </body>
    </html>
  );
}

export default Layout;