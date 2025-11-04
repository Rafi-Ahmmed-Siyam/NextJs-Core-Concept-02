import Link from 'next/link';
import React from 'react';

const Navbar = () => {
   return (
      <nav className="flex items-center justify-between px-9 bg-gray-800 py-2.5">
         <div>
            <h2 className="font-bold text-xl">Next.JS-2</h2>
         </div>
         <div>
            <ul className="flex items-center gap-4">
               <Link href={'/'}>
                  <li>Home</li>
               </Link>
               <Link href={'/posts'}>
                  <li>Posts</li>
               </Link>
               <Link href={'/meals'}>
                  <li>Meals</li>
               </Link>
            </ul>
         </div>
      </nav>
   );
};

export default Navbar;
