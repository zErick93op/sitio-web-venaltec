export const GET_POSTS = `
  query GetPosts {
    posts {
      nodes {
        id
        title
        slug
        excerpt
        date
        featuredImage{
         node{
          sourceUrl
          altText
         }
        }
      }
    }
  }
`;