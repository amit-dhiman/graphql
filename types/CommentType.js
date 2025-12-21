const { GraphQLObjectType, GraphQLID, GraphQLString, GraphQLUnionType, } = require("graphql");

const Post = require('../models/Post');
const Video = require('../models/Video');
const PostType = require("./PostType");
const VideoType = require("./VideoType");

const CommentableType = new GraphQLUnionType({
  name:"Commentable",
  types:[PostType, VideoType],
  resolveType: (value)=>{
    if(value.url){
      return "Video";
    }
    if(value.content){
      return "Post";
    }
  }
})

const CommentType = new GraphQLObjectType({
  name: "Comment",
  fields: () => ({
    id: { type: GraphQLID },
    content: { type: GraphQLString },
    commentableId: { type: GraphQLID },
    commentableType:{type: GraphQLString},
    commentableData:{
      type: CommentableType,
      resolve: async(parent)=>{
        if(parent.commentableType =="Post"){
          return await Post.findById(parent.commentableId)
        }
        if(parent.commentableType =="Video"){
          return await Video.findById(parent.commentableId)
        }
        return null
      }
    }
  })
});

module.exports = CommentType