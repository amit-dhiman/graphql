const { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLList, } = require("graphql");
const Author = require('../models/Author')

const BookType = new GraphQLObjectType({
  name: "Book",
  fields: () => {
    const AuthorType = require("./AuthorType");

    return {
      id: { type: GraphQLID },
      title: { type: GraphQLString },
      authorId: { type: GraphQLID },
      author: {
        // type: new GraphQLList(AuthorType),
        type: AuthorType,
        resolve(parent) {
          return Author.findById(parent.authorId)
        }
      }
    }
  }
});

module.exports = BookType;
