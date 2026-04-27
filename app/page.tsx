import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 justify-top bg-zinc-50 font-sans dark:bg-white">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center py-12 px-16 bg-white dark:bg-white sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-black">
            Favourite Books 
          </h1>
          <p className="max-w-xl text-lg leading-8 text-zinc-700 dark:text-zinc-500">
            Add your favourite books to this collection and rate / review them!
          </p>
        </div>
      </main>
    </div>
  );
}
