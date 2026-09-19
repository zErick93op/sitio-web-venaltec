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

export const GET_POST_BY_SLUG = `
  query GetPostBySlug($id: ID!, $idType: PostIdType!) {
    post(id: $id, idType: $idType) {
      id
      databaseId
      title
      content
      date
      slug

      featuredImage{
        node{
          sourceUrl
          altText          
        }    
      }


      comments {
        nodes {
          id
          content
          date
          author {
            node {
              name
            }
          }
        }
      }
    }
  }
`;


export const CREATE_COMMENT = `
  mutation CreateComment(
    $content: String!
    $author: String!
    $authorEmail: String!
    $commentOn: Int!
  ) {
    createComment(
      input: {
        content: $content
        author: $author
        authorEmail: $authorEmail
        commentOn: $commentOn
      }
    ) {
      success
      comment {
        id
        content
        date
        author {
          node {
            name
          }
        }
      }
    }
  }
`;