import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {GET_POSTS} from "@/lib/queries"
import {fetchAPI} from "@/lib/wordpress"

export default async function blog(){

    const data = await fetchAPI(GET_POSTS);

    return(
        <>
        <Navbar/>
        <main>
            <div>
            <h1>Blog</h1>
            </div>
            <section className="flex ">
                {data.posts.nodes.map((post) => (
                    <article key={post.id} className="m-[12px] w-[495px]">
                    <img src={post.featuredImage?.node?.sourceUrl} alt={post.featuredImage?.node?.altText || post.title}/>
                    <span>{post.categories?.edges?.[0]?.node?.name || "Sin categoría"}</span>
                    <h2>{post.title}</h2>
                    <p dangerouslySetInnerHTML={{ __html: post.excerpt }} />
                    <a>Ver más</a>
                    </article>
                ))}
            </section>
        </main>
        <Footer/>
        </>
    );
};