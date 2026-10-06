'use client'

import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {GET_POSTS, GET_POST_BY_SLUG, CREATE_COMMENT} from "@/lib/queries"
import {fetchAPI} from "@/lib/wordpress"
import Link from 'next/link';
import IconReloj3 from '../../../../public/iconos/IconReloj3';
import IconTag from '../../../../public/iconos/IconTag';
import DotField from '@/components/DotField';
import LatticeLoader from '@/components/LatticeLoader';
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

export default function BlogPost() {
    const params = useParams();
    const slug = params.slug;
    
    const [post, setPost] = useState(null);
    const [allPosts, setAllPosts] = useState([]);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState({ nombre: '', email: '', contenido: '' });
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                const postsData = await fetchAPI(GET_POSTS);
                const posts = postsData.posts.nodes;
                setAllPosts(posts);
                
                const postData = await fetchAPI(GET_POST_BY_SLUG, { id: slug, idType: 'SLUG' });
                const post = postData.post || null;
                setPost(post);
                    if (post) {
                        setComments(post.comments?.nodes?.filter(Boolean) || []);
                    }   
            } catch (error) {
                console.error('Error fetching post:', error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [slug]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!newComment.nombre || !newComment.email || !newComment.contenido) {
            return;
        }

        setSubmitting(true);

        try {
            const data = await fetchAPI(CREATE_COMMENT, {
                content: newComment.contenido,
                author: newComment.nombre,
                authorEmail: newComment.email,
                commentOn: post.databaseId,
            });

            console.log('RESPUESTA CREATE_COMMENT:', data);

            if (!data.createComment?.success) {
                throw new Error('No se pudo publicar el comentario');
            }

            // Volvemos a consultar el post para obtener los comentarios actualizados
            const postData = await fetchAPI(GET_POST_BY_SLUG, {
                id: slug,
                idType: 'SLUG'
            });

            const updatedPost = postData.post || null;

            if (updatedPost) {
                setPost(updatedPost);
                setComments(updatedPost.comments?.nodes?.filter(Boolean) || []);
            }

            setNewComment({
                nombre: '',
                email: '',
                contenido: ''
            });

        } catch (error) {
            console.error('Error publicando comentario:', error);
        } finally {
            setSubmitting(false);
        }
    };

    const categories = useMemo(() => {
        const cats = new Set(['Todos']);
        allPosts.forEach(p => {
            p.categories?.edges?.forEach(edge => cats.add(edge.node.name));
        });
        return Array.from(cats);
    }, [allPosts]);

    const recentPosts = useMemo(() => 
        allPosts.filter(p => p.slug !== slug).slice(0, 5), 
    [allPosts, slug]);

    if (loading) {
        return (
            <>
            <Navbar/>
            <main className="min-h-screen flex items-center justify-center bg-[#F1F3FC]">
                <div className="text-[#414753]">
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
            </main>
            <Footer/>
            </>
        );
    }

    if (!post) {
        return (
            <>
            <Navbar/>
            <main className="min-h-screen flex items-center justify-center bg-[#F1F3FC]">
                <div className="text-center">
                    <h1 className="text-[#181C22] text-3xl font-bold mb-4">Artículo no encontrado</h1>
                    <Link href="/blog" className="text-[#005AB4] font-bold">Volver al blog</Link>
                </div>
            </main>
            <Footer/>
            </>
        );
    }

    return (
        <>
        <Navbar/>
        <main className="bg-[#F1F3FC] min-h-screen relative z-10">
            <div className="absolute inset-0 z-0">
                <DotField dotRadius={1.5}
                dotSpacing={24}
                bulgeStrength={67}
                glowRadius={160}
                sparkle={false}
                waveAmplitude={0}
                cursorRadius={500}
                cursorForce={0.1}
                bulgeOnly
                gradientFrom="#111827"
                gradientTo="#4b5563"
                glowColor="transparent" />
            </div>
            <div className='relative z-20'>
                <motion.article initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="max-w-[1200px] mx-auto px-[32px] py-[60px] grid lg:grid-cols-[1fr_320px] gap-[60px]">
                    <div className="bg-white rounded-[16px] overflow-hidden border border-[#C1C6D5]">
                        {post.featuredImage?.node?.sourceUrl && (
                            <img 
                                src={post.featuredImage.node.sourceUrl} 
                                alt={post.featuredImage.node.altText || post.title} 
                                className="w-full h-[400px] object-cover"
                            />
                        )}
                        <div className="p-[40px] md:p-[60px]">
                            <div className="flex flex-wrap gap-[8px] mb-[16px]">
                                {post.categories?.edges?.map((edge, i) => (
                                    <span key={i} className="text-[12px] font-medium bg-[#EBEDF7] px-[12px] py-[4px] rounded-[16px] text-[#414753]">
                                        {edge.node.name}
                                    </span>
                                ))}
                            </div>
                            <h1 className="text-[#181C22] text-[2.5rem] md:text-[3rem] font-bold mb-[24px] leading-tight">
                                {post.title}
                            </h1>
                            <div className="text-[#414753] text-[16px] leading-relaxed mb-[8px]">
                                {post.date && <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}</time>}
                            </div>
                            <div className="text-[#181C22] leading-relaxed" dangerouslySetInnerHTML={{ __html: post.content }} />
                        </div>
                    </div>

                    <aside className="space-y-[32px]">
                        <div className="bg-white rounded-[16px] p-[24px] border border-[#C1C6D5] top-[100px]">
                            <div className='inline-flex items-center gap-[8px] mb-[16px]'>
                                <h3 className="text-[#181C22] font-bold text-[18px]">Categorías</h3>
                                <IconTag/>
                            </div>
                            <div className="flex flex-wrap gap-[8px]">
                                {categories.map((cat) => (
                                    <Link 
                                        key={cat} 
                                        href={`/blog?categoria=${encodeURIComponent(cat)}`}
                                        className="text-[12px] font-medium bg-[#EBEDF7] px-[12px] py-[4px] rounded-[16px] text-[#414753] hover:bg-[#005AB4] hover:text-white transition-colors"
                                    >
                                        {cat}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-[16px] p-[24px] border border-[#C1C6D5]">
                            <div className='inline-flex gap-[8px] items-center mb-[16px]'>
                                <h3 className="text-[#181C22] font-bold text-[18px]">Posts Recientes</h3>
                                <IconReloj3/>
                            </div>
                            <div className="space-y-[16px]">
                                {recentPosts.map((p) => (
                                    <Link key={p.id} href={`/blog/${p.slug}`} className="block group">
                                        <div className="flex gap-[12px]">
                                            <img 
                                                src={p.featuredImage?.node?.sourceUrl} 
                                                alt="" 
                                                className="w-[80px] h-[60px] object-cover rounded-[8px] flex-shrink-0"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-[#181C22] font-medium text-[14px] line-clamp-2 group-hover:text-[#005AB4] transition-colors">
                                                    {p.title}
                                                </p>
                                                <span className="text-[#414753] text-[12px]">
                                                    {p.date && new Date(p.date).toLocaleDateString('es-ES', { month: 'short', day: 'numeric' })}
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </aside>
                </motion.article>

                <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.4, duration: 0.5}} variants={{ hidden: { opacity: 0, y:50}, visible: { opacity: 1, y: 0} }} className="max-w-[1200px] mx-auto px-[32px] pb-[60px]">
                    <div className="bg-white rounded-[16px] p-[40px] border border-[#C1C6D5]">
                        <h2 className="text-[#181C22] font-bold text-[24px] mb-[24px]">Comentarios</h2>
                        
                        <form onSubmit={handleSubmit} className="space-y-[16px] mb-[40px]">
                            <h3 className="text-[#181C22] font-bold text-[18px]">Deja tu comentario</h3>
                            <div className="grid md:grid-cols-2 gap-[16px]">
                                <div>
                                    <label htmlFor="nombre" className="block text-[#414753] text-[14px] mb-[4px] font-medium">Nombre *</label>
                                    <input
                                        id="nombre"
                                        type="text"
                                        value={newComment.nombre}
                                        onChange={(e) => setNewComment({...newComment, nombre: e.target.value})}
                                        required
                                        className="w-full p-[12px] border border-[#C1C6D5] rounded-[8px] focus:outline-none focus:border-[#005AB4]"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-[#414753] text-[14px] mb-[4px] font-medium">Email *</label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={newComment.email}
                                        onChange={(e) => setNewComment({...newComment, email: e.target.value})}
                                        required
                                        className="w-full p-[12px] border border-[#C1C6D5] rounded-[8px] focus:outline-none focus:border-[#005AB4]"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="contenido" className="block text-[#414753] text-[14px] mb-[4px] font-medium">Comentario *</label>
                                <textarea
                                    id="contenido"
                                    value={newComment.contenido}
                                    onChange={(e) => setNewComment({...newComment, contenido: e.target.value})}
                                    required
                                    rows={4}
                                    className="w-full p-[12px] border border-[#C1C6D5] rounded-[8px] focus:outline-none focus:border-[#005AB4] resize-none"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="bg-[#005AB4] text-white px-[32px] py-[12px] rounded-[8px] font-bold hover:bg-[#004499] transition-colors disabled:opacity-50 cursor-pointer"
                            >
                                {submitting ? 'Publicando...' : 'Publicar comentario'}
                            </button>
                        </form>

                        <div className="border-t border-[#C1C6D5] pt-[24px]">
                            <h3 className="text-[#181C22] font-bold text-[18px] mb-[16px]">
                                {comments.length} comentario{comments.length !== 1 ? 's' : ''}
                            </h3>
                            {comments.length === 0 ? (
                                <p className="text-[#414753] text-center py-[24px]">Sé el primero en comentar</p>
                            ) : (
                                <div className="space-y-[16px]">
                                    {comments.map((comment) => (
                                        <div key={comment.id} className="p-[16px] bg-[#F1F3FC] rounded-[12px]">
                                            <div className="flex items-center gap-[12px] mb-[8px]">
                                                <div className="w-[40px] h-[40px] bg-[#005AB4] text-white rounded-full flex items-center justify-center font-bold text-[16px]">
                                                    {comment?.author?.node?.name?.charAt(0).toUpperCase() || 'A'}
                                                </div>
                                                <div>
                                                    <p className="text-[#181C22] font-bold">{comment.author?.node?.name || 'Anónimo'}</p>
                                                    <p className="text-[#414753] text-[12px]">{new Date(comment.date).toLocaleDateString('es-ES')}</p>
                                                </div>
                                            </div>
                                            <div className="text-[#181C22] leading-relaxed" dangerouslySetInnerHTML={{ __html: comment.content }}>

                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </motion.section>
            </div>
        </main>
        <Footer/>
        </>
    );
}