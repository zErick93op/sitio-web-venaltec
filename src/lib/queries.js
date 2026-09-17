export const GET_POSTS = `
  query GetPosts {
    posts {
      nodes {
        id
        title
        slug
        excerpt
        date
        content
        categories {
         edges {
          node {
           id
           name
           slug
          }
         }
        }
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