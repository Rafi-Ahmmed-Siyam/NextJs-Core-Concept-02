'use client';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';

const MealSearchInput = () => {
   const [search, setSearch] = useState('');
   const router = useRouter();
   const pathname = usePathname();

   useEffect(() => {
      const url = `${pathname}?search=${search}`;
      router.push(url);
   }, [search, router, pathname]);

   return (
      <div className="flex justify-center ">
         <input
            onChange={(e) => setSearch(e.target.value)}
            className="bg-white text-black"
            type="text"
            name="search"
            id="search"
         />
      </div>
   );
};

export default MealSearchInput;
