import Link from 'next/link';
import style from './post.module.css';
const getPosts = async () => {
   const res = await fetch('https://jsonplaceholder.typicode.com/posts');
   const data = res.json();
   return data;
};

const posts = async () => {
   const posts = await getPosts();
   // console.log(posts);
   return (
      <div>
         <h2 className="mb-3">This is post page</h2>
         <div className="grid grid-cols-4 gap-3">
            {posts.map((post) => (
               <div className={`border p-2.5 ${style.postTitle}`} key={post.id}>
                  <h2 className="font-bold">{post.id}</h2>
                  <h2 className="font-semibold">{post.title}</h2>
                  <p>{post.body}</p>
                  <Link
                     className="text-yellow-300 underline"
                     href={`/posts/${post.id}`}
                  >
                     Details
                  </Link>
               </div>
            ))}
         </div>
      </div>
   );
};

export default posts;
