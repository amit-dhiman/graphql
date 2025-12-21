const { GraphQLSchema, GraphQLObjectType, GraphQLString, GraphQLInt, GraphQLList, GraphQLInputObjectType, GraphQLID, GraphQLNonNull } = require('graphql');

const AuthorType = require('../types/AuthorType');
const BookType = require("../types/BookType");
const CategoryType = require('../types/CategoryType');
const BookPaginationType = require('../types/BookPaginationType');
const Author = require("../models/Author");
const Book = require("../models/Book");
const Category = require("../models/Category");

// ------------------------------
const Post = require('../models/Post');
const Video = require('../models/Video');
const Comment = require('../models/Comment');
const PostType = require('../types/PostType');
const VideoType = require('../types/VideoType');
const CommentType = require('../types/CommentType');


const Mutation = new GraphQLObjectType({
  name: "Mutation",
  fields: {
    addAuthor: {
      type: AuthorType,
      args: {
        name: { type: GraphQLString }
      },
      resolve(parents, args) {
        const author = new Author({ name: args.name });
        return author.save();
      }
    },
    addBook: {
      type: BookType,
      args: {
        title: { type: GraphQLString },
        authorId: { type: GraphQLID },
        categoryIds: { type: new GraphQLList(GraphQLID) }
      },
      resolve(parents, args) {
        const book = new Book({
          title: args.title,
          authorId: args.authorId,
          categoryIds: args.categoryIds,
        });
        return book.save();
      }
    },
    addCategory: {
      type: CategoryType,
      args: {
        name: { type: new GraphQLNonNull(GraphQLString) },
        parentCategory: { type: GraphQLID }
      },
      resolve(parent, args) {
        const category = new Category({
          name: args.name,
          parentCategory: args.parentCategory || null
        });
        return category.save();
      }
    },

    // --------------

    addPost: {
      type: PostType,
      args: {
        title: { type: new GraphQLNonNull(GraphQLString) },
        content: { type: GraphQLString }
      },
      resolve(parent, args) {
        const post = new Post({
          title: args.title,
          content: args.content
        });
        return post.save();
      }
    },
    addVideo: {
      type: VideoType,
      args: {
        title: { type: new GraphQLNonNull(GraphQLString) },
        url: { type: GraphQLString }
      },
      resolve(parent, args) {
        const video = new Video({
          title: args.title,
          url: args.url
        });
        return video.save();
      }
    },
    addComment: {
      type: CommentType,
      args: {
        content: { type: new GraphQLNonNull(GraphQLString) },
        commentableId: { type: new GraphQLNonNull(GraphQLString) },
        commentableType: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve(parent, args) {
        const comment = new Comment({
          content: args.content,
          commentableId: args.commentableId,
          commentableType: args.commentableType,
        });
        return comment.save();
      }
    },


  }
});

const RootQuery = new GraphQLObjectType({
  name: "RootQueryType",
  fields: {
    authors: {
      type: new GraphQLList(AuthorType), // One to Many Relation
      resolve() {
        return Author.find();
      }
    },
    books: {
      type: BookPaginationType,
      args: {
        page: { type: GraphQLInt },
        authorId: { type: GraphQLID }
      },
      async resolve(parent, args) {
        const limit = 5;
        const page = args.page || 1;
        const offset = (page - 1) * limit;

        const filter = {};
        if (args.authorId) filter.authorId = args.authorId;

        const totalCount = await Book.countDocuments(filter);
        const totalPages = Math.ceil(totalCount / limit);

        const books = await Book.find(filter).skip(offset).limit(limit);
        return {
          books,
          // totalPages,
          currentPage: page,
          hasNextPage: page < totalPages ? 'true' : 'false',
          hasPreviousPage: page > 1 ? 'true' : 'false'
        }
      }
    },
    category: {
      type: CategoryType,
      args: { id: { type: GraphQLID } },
      resolve(parent, args) {
        return Category.findById(args.id);
      }
    },
    categories: {
      type: new GraphQLList(CategoryType),
      args: { id: { type: GraphQLID } },
      resolve(parent, args) {
        const query = {}; if (args.id) query.id = args.id
        return Category.find();
      }
    },
    posts:{
      type: new GraphQLList(PostType),
      resolve(){
        return Post.find();
      }
    },
    videos:{
      type: new GraphQLList(VideoType),
      resolve(){
        return Video.find();
      }
    },
    comments:{
      type: new GraphQLList(CommentType),
      resolve(){
        return Comment.find();
      }
    },
  }
});

module.exports = new GraphQLSchema({
  query: RootQuery,
  mutation: Mutation
})