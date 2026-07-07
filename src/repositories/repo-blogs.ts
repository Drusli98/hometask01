interface Blogs {
    id: number
    name: string
    description: string
    websiteUrl: string
}

const blogs: Blogs[] = []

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

    updateBlog (id:number,name: string, description: string, websiteUrl: string) {
        let requiredBlog = blogs.find(blog => blog.id === id)
        if(requiredBlog){
            requiredBlog = {
                id,
                name,
                description,
                websiteUrl
            }
        }
        return
    },

    deleteBlog (id: number) {
        const requiredBlog = blogs.find(blog => blog.id === id)
        if (requiredBlog) {
            blogs.splice(requiredBlog.id, 1)
            return true
        }
        return false
    }
}