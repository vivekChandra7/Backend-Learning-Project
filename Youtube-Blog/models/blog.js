const {Schema , model} = require("mongoose");


// schema for blog

const blogSchema = new Schema({
    title : {
        type : String,  
        required : true,

    },
    body:{
        type : String,
        required : true,
    },
    coverImageUrl : {
        type : String,
        required : false,
    },
    createdBy:{
        type: Schema.Types.ObjectId,
        ref : "User",
        required : true,    
    }
},{
    timestamps : true,
});

const Blog = model("Blog", blogSchema);

module.exports = Blog;

