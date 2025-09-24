// app/page.tsx
export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      {/* Heading */}
      <h1 className="text-4xl font-bold mb-4 text-blue-600">
        AI Project Intro
      </h1>

      {/* Intro Text */}
      <p className="text-lg text-gray-700 max-w-xl text-center">
        Ye ek simple Next.js 15 project hai jisme hum Artificial Intelligence (AI) 
        ka intro show kar rahe hain. Future me aap isko expand karke apna 
        AI based project bana sakte ho 🚀
      </p>
    </main>
  );
}
