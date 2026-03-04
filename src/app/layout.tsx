import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Assertiva Recuperação de Crédito — Para seu crédito render mais",
  description:
    "Consultoria especializada em recuperação de crédito. Atuamos com clientes de diversos segmentos para recuperar crédito e eliminar inadimplência.",
  keywords: [
    "recuperação de crédito",
    "cobrança",
    "inadimplência",
    "consultoria financeira",
    "gestão de crédito",
    "Espírito Santo",
  ],
  openGraph: {
    title: "Assertiva Recuperação de Crédito",
    description:
      "Consultoria especializada em recuperação de crédito. Para seu crédito render mais.",
    type: "website",
    locale: "pt_BR",
    url: "https://assertivarc.com.br",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
