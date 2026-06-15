import type { Metadata } from 'next';
import { QueryProvider } from './providers/query-provider';

import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gerenciamento de Produtos',
  description: 'CRUD de produtos com Next.js, PrimeReact e Nest.js',
};
//Isso faz a aplicação inteira poder usar React Query
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}