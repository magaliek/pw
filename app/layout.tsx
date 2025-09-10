import "./globals.css";
import Nav from '@/components/Nav';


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
        <body className="min-h-screen bg-[#110207] min-w-[320px]">
        <Nav/>
        {children}
        </body>
        </html>
    );
}
