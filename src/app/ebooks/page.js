'use client';

import { useEffect, useMemo, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CardEbooks from '@/components/CardEbooks';
import LatticeLoader from '@/components/LatticeLoader';
import { GET_EBOOKS } from '@/lib/queries';
import { fetchAPI } from '@/lib/wordpress';
import { motion } from "framer-motion"

export default function EbooksPage() {
  const [ebooks, setEbooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEbooks = async () => {
      try {
        const data = await fetchAPI(GET_EBOOKS);
        setEbooks(data?.ebooks?.nodes || []);
      } catch (error) {
        console.error('Error fetching ebooks:', error);
      } finally {
        setLoading(false);
      }
    };

    loadEbooks();
  }, []);

  const ebookCards = useMemo(() => {
    return ebooks.flatMap((ebook) => {
      const rawCards = ebook?.ebooksCards;
      const cards = Array.isArray(rawCards)
        ? rawCards
        : rawCards
          ? [rawCards]
          : [];

      return cards.map((card, index) => ({
        id: `${ebook?.id || 'ebook'}-${index}`,
        title: card?.titulo || ebook?.title || 'Ebook',
        category: card?.categoria || 'Ebook',
        image: card?.portada?.node?.sourceUrl,
        alt: card?.portada?.node?.altText || card?.titulo || ebook?.title || 'Ebook',
        downloadUrl: card?.descargas?.node?.mediaItemUrl,
        downloadTitle: card?.descargas?.node?.title || 'Descargar eBook',
        target: '_blank',
      }));
    });
  }, [ebooks]);

  return (
    <>
      <Navbar />
      <div className='min-h-150 bg-black rounded-bl-[100px] rounded-br-[100px] bg-[url(/carrusel-inicio/imagen1.webp)] bg-cover bg-center relative'>
      <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/40 to-transparent" />
        <div className='w-full h-full p-[10px] md:p-[50px] absolute flex flex-col justify-center md:justify-start '>

            <motion.h1 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className=' text-[5rem] md:text-[10rem] bg-linear-to-r from-[#1E4F91] via-[#1E4F91] to-[#00103E] bg-clip-text text-transparent font-bold'>eBooks</motion.h1>
            
            <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.3, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className='font-medium text-[1.3rem] text-white'>Amplia tu conocimiento a través de libros digitales que potencian tu futuro</motion.span>
    
            <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className=" border-[#A73918] border-b-4 block w-[120px] mt-[10px]"/>
        </div>
      </div>
      <main className="min-h-auto bg-[#F1F3FC]">
        <section className="mx-auto max-w-[1200px] px-[20px] pb-[64px] md:px-[40px] py-[80px]">
          {loading ? (
            <div className="w-full py-12 text-center text-[#414753]">
              <LatticeLoader
                status="working"
                label="Cargando"
                doneLabel="Done in"
                errorLabel="Failed after"
                pattern="orbit"
                grid={3}
                shape="round"
                doneColor="#22c55e"
                errorColor="#ef4444"
                cellSize={6}
                gap={2}
                fontSize={14}
                step={90}
                idleOpacity={0.15}
                glow={false}
                glowColor=""
                showTimer
                color="#1E4F91"
              />
            </div>
          ) : ebookCards.length === 0 ? (
            <div className="rounded-[18px] border border-[#C1C6D5] bg-white px-6 py-12 text-center text-[#414753]">
              No se encontraron ebooks disponibles por el momento.
            </div>
          ) : (
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="grid gap-[24px] md:grid-cols-2 xl:grid-cols-3">
              {ebookCards.map((ebook) => (
                <CardEbooks key={ebook.id} ebook={ebook} />
              ))}
            </motion.div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
