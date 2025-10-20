'use client';
import Header from './components/Header';
import Content from './components/Content';
import Footer from './components/Footer';
import { useTheme } from './contexts/ThemeContext';

export default function Home() {
  const { theme } = useTheme();

  const style = {
    backgroundColor: theme === 'light' ? '#fff' : '#000',
    color: theme === 'light' ? '#000' : '#fff',
    minHeight: '100vh',
    padding: '20px',
  };

  return (
    <div style={style}>
      <Header />
      <Content />
      <Footer />
    </div>
  );
}
