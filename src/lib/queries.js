// Esta Query consume la data de los del Post para cada card que sale en el blog de mi WPHeadless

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

//Esta Query consume la data de los del de cada card en el blog y lo pone en el Post 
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

// Esta Query consume la data de los Comentarios del Post del blog de mi WPHeadless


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

// Esta Query consume la data del Ebooks de mi WPHeadless usando el Plugin ACF
export const GET_EBOOKS = `
  query GetEbooks {
    ebooks {
      nodes {
        id
        title
        slug
        ebooksCards {
          categoria
          titulo
          portada {
            node {
              sourceUrl
              altText
            }
          }
          descargas {
            node {
              mediaItemUrl
              title
              mimeType
              fileSize
            }
          }
        }
      }
    }
  }
`;
