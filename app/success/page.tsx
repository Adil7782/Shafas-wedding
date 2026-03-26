import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function SuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] text-center">
      <div className="bg-stone-50 p-6 rounded-full mb-6">
        <CheckCircle2 className="w-16 h-16 text-stone-800" />
      </div>
      <h1 className="text-4xl font-serif mb-4 text-stone-800 tracking-tight">
        Thank You!
      </h1>
      <p className="text-stone-600 mb-10 max-w-sm text-lg leading-relaxed">
        Your photos have been successfully shared. We truly appreciate you capturing these candid moments with us.
      </p>
      
      <Link 
        href="/"
        className="text-stone-500 font-medium underline underline-offset-4 hover:text-stone-800 transition-colors"
      >
        Upload more photos for another guest
      </Link>
    </div>
  );
}
