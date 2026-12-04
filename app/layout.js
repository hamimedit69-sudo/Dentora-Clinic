import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ChatWidget from "./components/ChatWidget";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "Dentora | Family-Friendly Dental Care",
  description:
    "Permanent natural-looking solutions to replace missing teeth and restore confident healthy smiles.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${font.className} antialiased`}>
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}