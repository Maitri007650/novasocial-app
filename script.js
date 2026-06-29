let posts=[

{

name:"Maitri",

text:"Welcome To NovaSocial",

likes:0,

time:"Now"

},

{

name:"Maitri",

text:"My First Post",

likes:0,

time:"Now"

}

];

function display()
{

let html="";

for(

let i=0;

i<posts.length;

i++

)

{

html+=`

<div class="post">

<div class="user">

👩 ${posts[i].name}

•

${posts[i].time}

</div>

<h2>

${posts[i].text}

</h2>

<div class="likes">

<button
onclick="like(${i})">

❤️ ${posts[i].likes}

</button>

</div>

</div>

`;

}

document
.getElementById(
"feed"
)
.innerHTML=
html;

}

function addPost()
{

let text=

document
.getElementById(
"postInput"
)
.value;

if(text==="")
{

return;

}

posts.unshift({

name:"Maitri",

text:text,

likes:0,

time:"Just now"

});

display();

}

function like(i)
{

posts[i].likes++;

display();

}

display();
