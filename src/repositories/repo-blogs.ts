interface Blogs {
    id: number
    name: string
    description: string
    websiteUrl: string
}

export const blogs: Blogs[] = []

export const blogsRepository = {

    getAllBlogs() {
        return blogs
    },

    postBlogs(name: string, description: string, websiteUrl: string) {
        const lastId = blogs[blogs.length - 1]?.id || 0

        const newBlog = {
            id: lastId + 1,
            name,
            description,
            websiteUrl,
        }
        blogs.push(newBlog)
        return newBlog
    },

    getBlog (id: number) {
        return blogs.find(blog => blog.id === id)
    },

    updateBlog (id: number, name: string, description: string, websiteUrl: string) {
        const requiredBlog = blogs.find(blog => blog.id === id)
        if(requiredBlog){
            requiredBlog.name = name
            requiredBlog.description = description
            requiredBlog.websiteUrl = websiteUrl
            return true
        }
        return false
    },

    deleteBlog (id: number) {
        const blogIndex = blogs.findIndex(blog => blog.id === id)
        if (blogIndex === -1) {
            return false
        }
        blogs.splice(blogIndex, 1)
        return true
    },

    deleteAllBlogs() {
        blogs.length = 0
    }
}
