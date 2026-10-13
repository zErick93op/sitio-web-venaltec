import BlogPost from "./postClient";
import { GET_POST_BY_SLUG } from "@/lib/queries";
import { fetchAPI } from "@/lib/wordpress";

export async function generateMetadata({ params }) {
    const { slug } = await params;

    const data = await fetchAPI(GET_POST_BY_SLUG, {
        id: slug,
        idType: 'SLUG',
    })

    const post = data.post;

    if(!post) {
        return {
            title: "Articulo no encontrado"
        };
    }

    return {
        title: post.title,
        description: post.excerpt
        ?.replace(/<[^>]*>/g, '')
        .trim(),
        openGraph: {
        title: post.title,
        images: post.featuredImage?.node?.sourceUrl
            ? [post.featuredImage.node.sourceUrl]
            : [],
        },
    };

}

export default function page(){
    return(
        <>
        <BlogPost/>   
        </>
    )
}