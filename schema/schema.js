const { GraphQLSchema, GraphQLObjectType, GraphQLString, GraphQLInt, GraphQLList,GraphQLInputObjectType,GraphQLNonNull } = require('graphql');
const User= require('../models/User');

const UserType = new GraphQLObjectType({
  name: "User",
  fields: {
    id: { type: GraphQLString },
    name: { type: GraphQLString },
    age: { type: GraphQLInt },
  }
});

const UserInputType= new GraphQLInputObjectType({
  name:'UserInput',
  fields:{
    name:{type: new GraphQLNonNull(GraphQLString)},
    age:{ type: GraphQLInt}
  }
})

const RootQuery = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    users: {
      type: new GraphQLList(UserType),
      // args: { id: { type: GraphQLString } },
      resolve(parent, args) {
        return User.find();
      }
    },
    user: {
      type: new GraphQLList(UserType),
      args: { id: { type: GraphQLString } },
      resolve(parent, args) {
        return User.findById(args.id);
      }
    },

  }
});

const Mutation = new GraphQLObjectType({
  name: "Mutation",
  fields: {
    addUser: {
      type: UserType,
      args: {
        input: {type: UserInputType}
      },
      async resolve(_,{input}) {
        if(!input.name || input.name.length <3){
          throw new Error("Name must be at least 3 char")
        }
        const user = new User({
          name: input.name,
          age: input.age
        })
        return await user.save();
      }
    },

    updateUser: {
      type: UserType,
      args: {
        id: { type: GraphQLString },
        name: { type: GraphQLString },
        age: { type: GraphQLString },
      },
      async resolve(parent, args) {
       return await User.findByIdAndDelete(args.id,{name:args.name, age:args.age},{new:true})
      }
    },

    deleteUser: {
      type: UserType,
      args: {
        id: { type: GraphQLString },
      },
      async resolve(parent, args) {
        return await User.findByIdAndDelete(args.id)
      }
    },
  }
})







module.exports = new GraphQLSchema({
  query: RootQuery,
  mutation: Mutation
})