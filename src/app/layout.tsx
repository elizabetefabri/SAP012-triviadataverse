import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/lato/latin-400.css';
import '@fontsource/lato/latin-700.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://elizabetefabri.github.io/SAP012-triviadataverse/'),
  title: 'Trivia',
  description: 'Quiz de tecnologia com perguntas sorteadas, resposta na hora e ranking.',
  authors: [{ name: 'Elizabete Fabri', url: 'https://elizabetesousafabri.com.br' }],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
