import { createGuest } from "./actions";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] text-center">
      <h1 className="text-4xl sm:text-5xl font-serif mb-6 text-stone-800 tracking-tight">
        Welcome to Our Wedding
      </h1>
      <p className="text-stone-600 mb-10 max-w-sm text-lg leading-relaxed">
        We're so glad you're here. Please enter your name to share your candid snaps with us!
      </p>
      
      <form action={createGuest} className="w-full flex flex-col gap-4">
        <input 
          type="text" 
          name="name" 
          required 
          placeholder="Your full name"
          className="w-full p-4 border border-stone-200 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-stone-400 bg-stone-50 transition-all placeholder:text-stone-400"
        />
        <button 
          type="submit" 
          className="w-full bg-stone-800 text-white p-4 rounded-xl text-lg font-medium hover:bg-stone-700 transition-colors shadow-md active:scale-[0.98]"
        >
          Begin Uploading
        </button>
      </form>
    </div>
  );
}
