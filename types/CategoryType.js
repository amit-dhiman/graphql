const  { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLList
 } = require('graphql');

const Category = require('../models/Category');
const Book = require('../models/Book');
const BookType = require('./BookType');

const CategoryType = new GraphQLObjectType({
  name: "Category",
  fields: ()=>{
    return {
      id: {type: GraphQLID },
      name:{ type: GraphQLString},
      parentCategory:{
        type: CategoryType,
        resolve(parent){
          return parent.parentCategory ? Category.findById(parent.parentCategory) : null
        }
      },
      subcategories:{
        type: new GraphQLList(CategoryType),
        resolve(parent){
          return Category.find({parentCategory: parent.id})
        }
      }
      // books:{
      //   type: new GraphQLList(BookType),
      //   async resolve(parent, args){
      //     return Book.find({categoryIds: parent.id})
      //   }
      // }
    }
  }
})

module.exports = CategoryType;