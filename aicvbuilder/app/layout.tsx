import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "next-themes"
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })

export const metadata: Metadata = {
  title: {
    template : "%s - AI Resume Builder", // if we are in a sub page the name will be for exp : login - ai resume builder  
    absolute : "AI Resume Builder" // if we are in the main page the name will be ai resume builder  
                                    // ( the name on the top of the url link of teh page in teh browser behinf the favicon.ic image ( in the app folder))
  },
  description: "AI Resume Builder is the easiest way to create a professional Resume that will help you land your dream job ...  ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning className="bg-background">
        <body className={`${inter.variable} ${playfair.variable} font-sans`}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster/>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>

  );
}
