const { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLList, } = require("graphql");
const Book = require("../models/Book");

const AuthorType = new GraphQLObjectType({
  name: "Author",
  fields: () => {
    const BookType = require("./BookType");

    return {
      id: { type: GraphQLID },
      name: { type: GraphQLString },
      books: {    // One to Many Relation
        type: new GraphQLList(BookType),
        resolve(parent,) {
          return Book.find({ authorId: parent.id })
        }
      }
    }
  }
});

module.exports = AuthorType