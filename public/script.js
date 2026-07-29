const API = "http://localhost:5000";


// Load posts when page opens

window.onload = function(){

    loadPosts();

};



// Get all posts

function loadPosts(){


    fetch(API + "/api/posts")

    .then(res => res.json())

    .then(posts => {


        let output = "";


        posts.forEach(post => {


            output += `

            <div class="post">

                <h3>${post.title}</h3>

                <p>${post.content}</p>

                <small>
                    By ${post.author}
                </small>


                <br><br>


                <button onclick="showComments('${post._id}')">
                    View Comments
                </button>


                <div id="comments-${post._id}"></div>


                <input id="comment-${post._id}" 
                placeholder="Write comment">


                <button onclick="addComment('${post._id}')">
                    Add Comment
                </button>


            </div>

            `;


        });


        document.getElementById("posts").innerHTML = output;


    });


}




// Create post

function createPost(){


    const post = {

        title: document.getElementById("title").value,

        content: document.getElementById("content").value,

        author: document.getElementById("author").value

    };



    fetch(API + "/api/posts",
    {

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(post)

    })

    .then(res=>res.json())

    .then(()=>{


        alert("Post created");

        loadPosts();


    });


}




// Add comment

function addComment(postId){


    const comment =
    document.getElementById(
        "comment-" + postId
    ).value;



    fetch(API + "/api/comments",
    {

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },


        body:JSON.stringify({

            postId:postId,

            username:"Guest",

            comment:comment

        })


    })

    .then(res=>res.json())

    .then(()=>{


        alert("Comment added");

        showComments(postId);


    });


}




// View comments

function showComments(postId){


    fetch(API + "/api/comments/" + postId)

    .then(res=>res.json())

    .then(comments=>{


        let output="";


        comments.forEach(c=>{


            output += `

            <p class="comment">

            ${c.username}: ${c.comment}

            </p>

            `;


        });



        document.getElementById(
            "comments-" + postId
        ).innerHTML = output;


    });


}