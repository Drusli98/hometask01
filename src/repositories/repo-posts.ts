import {blogs} from "./repo-blogs";
interface Posts {
    id: string,
    title: string,
    shortDescription: string,
    content: string,
    blogId: string,
    blogName: string
}

const posts: Posts[] = []

export const postsRepository = {
    getAllPosts() {
        return posts
    },

    getPost(id: string) {
        return posts.find(post => post.id === id)
    },

    postPost (title: string, shortDescription: string, content: string, blogId: string) {
        const lastId = Number(posts[posts.length - 1]?.id) || 0
        const blogIdfind = blogs.find(blog => blog.id === Number(blogId))
        const newId = String(lastId + 1);
        if(!blogIdfind) return null
        const newPost = {
        id: newId,
        title,
        shortDescription,
        content,
        blogId,
        blogName: blogIdfind.name
    }
    posts.push(newPost)
        return newPost
    },
    updatePost (id: string, title: string, shortDescription: string, content: string, blogId: string) {
        const post = posts.find(post => post.id === id)
        const blogIdfind = blogs.find(blog => blog.id === Number(blogId))
        if (!post || !blogIdfind) {
            return false
        }
        post.title = title
        post.shortDescription = shortDescription
        post.content = content
        post.blogId = blogId
        post.blogName = blogIdfind.name
        return true
    },
    deletePost (id: string) {
      const postIndex = posts.findIndex(post => post.id === id)
      if (postIndex === -1) {
          return false
      }
      posts.splice(postIndex, 1)
        return true
    },

    deleteAllPosts() {
        posts.length = 0
    }
}
