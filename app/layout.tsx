import "./globals.css";
import Navbar from "@/components/nav";



export const metadata = {
    title: "Magalie Robin Kalash",
    description: "Personal website",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
        <body className="min-h-screen bg-gray-800">
        <Navbar/>
        {children}
        </body>
        </html>
    );
}
