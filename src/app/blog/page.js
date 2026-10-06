'use client'

import { useState, useEffect, useMemo } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {GET_POSTS} from "@/lib/queries"
import {fetchAPI} from "@/lib/wordpress"
import Link from 'next/link';
import IconoFlecha from "../../../public/iconos/IconoFlecha";
import IconoLupa from '../../../public/iconos/IconoLupa';
import LatticeLoader from '@/components/LatticeLoader';
import IconoPlus from '../../../public/iconos/IconoPlus';
import { motion } from "framer-motion"

function getExcerpt(html, maxLength = 150) {
  const text = html
    .replace(/<[^>]*>/g, '')
    .replace(/\[&hellip;\]|\[…\]|&hellip;|…/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (text.length > maxLength) {
    return text.slice(0, maxLength).trimEnd() + '...';
  }

  return text;
}

const categories = ['Todos', 'Ciberseguridad', 'Starlink Rural', 'Energía Solar', 'Normatividad', 'Transformación Digital'];

export default function blog(){
    const [posts, setPosts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('Todos');
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPosts = async () => {
            try {
                const data = await fetchAPI(GET_POSTS);
                setPosts(data.posts.nodes);
            } catch (error) {
                console.error('Error fetching posts:', error);
            } finally {
                setLoading(false);
            }
        };
        loadPosts();
    }, []);

    const filteredPosts = useMemo(() => {
        return posts.filter(post => {
            const postCategory = post.categories?.edges?.[0]?.node?.name || "Sin categoría";
            const matchesCategory = selectedCategory === 'Todos' || postCategory === selectedCategory;
            const matchesSearch = searchTerm === '' || 
                post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (post.excerpt || '').toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [posts, selectedCategory, searchTerm]);

    return (
        <>
        <Navbar/>
        <main>
            <div className="px-[32px] py-[64px] flex justify-center bg-[#F1F3FC]">
                <div className="flex flex-col items-center">
                    <motion.span initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className=" w-fit text-[#3F5881] px-[16px] py-[4px] bg-[#B6D0FF] text-[12px] font-medium rounded-[16px] tracking-[0.6px]">PUBLICACIONES</motion.span>
                    <motion.h1 initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.3, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="text-[#005AB4] font-bold text-[3.3rem] md:text-[4rem] text-center">Blog de Transformación Tecnológica</motion.h1>
                </div>
            </div>
            <div className="px-[32px] py-[16px] flex flex-row gap-[16px] border-t-1 border-b-1 border-[#C1C6D5] items-center flex-wrap">
                <span className="text-[#181C22] text-[16px] font-bold  border-r-1 border-[#C1C6D5] pr-[16px]">Categorías:</span>
                {categories.map((cat) => (
                    <span
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-[12px] font-medium px-[16px] py-[6px] rounded-[16px] text-[#414753] cursor-pointer transition-colors ${
                            selectedCategory === cat
                                ? 'bg-[#005AB4] text-white'
                                : 'bg-[#EBEDF7] hover:bg-[#005AB4] hover:text-white'
                        }`}
                    >
                        {cat}
                    </span>
                ))}
            </div>
            <div className="py-[25px] bg-[#F1F3FC] flex justify-center items-center gap-[30px] w-full h-min-full flex-wrap">
                <div className="p-[24px] border-[#C1C6D5] border-1 flex flex-col justify-center items-center gap-[16px] w-[90%] md:w-[40%] rounded-[16px]">
                    <label htmlFor="buscarblog" className="text-[#181C22] font-bold">Buscar en el Blog</label>
                    <div className='w-full relative'>
                        <input id="buscarblog" type="text" placeholder="¿Qué tecnología buscas?" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="bg-white w-full p-[9px] rounded-[16px] border-[#C1C6D5] border-1 pl-[30px]"/>
                        <IconoLupa className='absolute left-2 top-1/2 -translate-y-1/2 ' />
                    </div>
                </div>
                <button className="p-[20px] border-[#C1C6D5] border-1 justify-center items-center gap-[16px] w-[90%] md:w-[40%] rounded-[16px] flex flex-row h-[90px] md:max-w-[250px] cursor-pointer">
                    <IconoPlus/>
                    <span className='font-bold'>Añade Un Post</span>
                </button>
            </div>
            <section className="flex bg-[#F1F3FC] p-[20px] md:p-[60px] justify-center flex-wrap">
                {loading ? (
                    <div className="w-full text-center py-12 text-[#414753]">
                        <LatticeLoader status="working"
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
                            color="#1E4F91"/>
                    </div>
                ) : filteredPosts.length === 0 ? (
                    <div className="w-full text-center py-12 text-[#414753]">No se encontraron posts</div>
                ) : (
                    filteredPosts.map((post) => (
                        <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.10, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} key={post.id} className="m-[12px] w-[100%] md:max-w-[400px] min-h-auto bg-white rounded-[16px] border-[#C1C6D5] border-1">
                            <img src={post.featuredImage?.node?.sourceUrl} alt={post.featuredImage?.node?.altText || post.title} className=" h-auto w-[100%] rounded-t-[16px]"/>
                            <div className="p-[24px] flex flex-col justify-between ">
                                <div>
                                    <span className="text-[#005AB4] text-[12px] font-bold">{post.categories?.edges?.[0]?.node?.name || "Sin categoría"}</span>
                                    <h2 className="text-[#181C22] text-[20px] font-normal">{post.title}</h2>
                                    <p className="text-[#414753] font-light mb-[24px]">{getExcerpt(post.excerpt, 150)}</p>
                                </div>
                                <div className='inline-flex items-center gap-[8px]'>
                                    <Link href={`/blog/${post.slug}`} className="text-[#005AB4] font-bold cursor-pointer w-fit">Leer más</Link> <IconoFlecha className="text-[#005AB4]" />
                                </div>
                            </div>
                        </motion.article>
                    ))
                )}
            </section>
        </main>
        <Footer/>
        </>
    );
}