'use client';
import { useLanguage } from '../contexts/LanguageContext';

const Content = () => {
  const { language } = useLanguage();

  const message =
    language === 'en'
      ? 'Welcome'
      : 'Selamat Datang';

  return (
    <>
  <main className='flex justify-center items-center p-10 text-gray-600'>
    <p className='text-4xl font-bold'>{message}</p>
    </main>
    </>
    )
};

export default Content;
