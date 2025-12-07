const { GraphQLSchema, GraphQLObjectType, GraphQLString, GraphQLInt, GraphQLList, GraphQLInputObjectType, GraphQLID } = require('graphql');

const AuthorType = require('../types/AuthorType');
const BookType = require("../types/BookType");
const Author = require("../models/Author");
const Book = require("../models/Book");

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
        authorId: { type: GraphQLID }
      },
      resolve(parents, args) {
        const book = new Book({
          title: args.title,
          authorId: args.authorId
        });
        return book.save();
      }
    }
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
      type: new GraphQLList(BookType),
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
        return await Book.find(filter).skip(offset).limit(limit);
      }
    },
  }
});

module.exports = new GraphQLSchema({
  query: RootQuery,
  mutation: Mutation
})