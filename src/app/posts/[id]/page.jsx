const getSinglePost = async (id) => {
   const post = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
   const data = post.json();
   return data;
};

const postDetails = async ({ params }) => {
   const { id } = await params;
   
   const post = await getSinglePost(id);
   console.log(post);

   return (
      <div>
         <h2 className="text-2xl font-bold">This is post details page</h2>
         <h3 className="text-xl font-semibold mt-10">Post Id: {id}</h3>
         <h2>{post.title}</h2>
         <p>{post.body}</p>
      </div>
   );
};

export default postDetails;
