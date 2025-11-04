import Image from "next/image";

export default function Home() {
   return (
      <div className=" dark:bg-black">
         <main className=" min-h-screen w-full max-w-3xl   py-32 px-16 dark:bg-black">
            <h2 className="text-3xl font-semibold text-center">
               This is Home page
            </h2>
            <Image
               className="dark:invert"
               src="/next.svg"
               alt="Next.js logo"
               width={100}
               height={20}
               priority
            />
         </main>
      </div>
   );
}
