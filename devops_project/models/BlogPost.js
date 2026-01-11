class BlogPost {
    constructor(title, author, description, publishedDate) {
        this.title = title;
        this.author = author;
        this.description = description;
        this.publishedDate = publishedDate;

        const timestamp = new Date().getTime();
        const random = Math.floor(Math.random() * 1000);
        this.id = timestamp + "" + random.toString().padStart(3, '0');
    }
}
module.exports = { BlogPost };