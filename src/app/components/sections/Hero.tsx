// src/app/components/sections/Hero.tsx
import AnimatedText from '../ui/AnimatedText';
import ThreeScene from '../ui/ThreeScene';

export default function Hero() {
  return (
    <section className="min-h-screen relative flex items-center justify-center">
      <ThreeScene />
      <div className="text-center z-10">
        <AnimatedText text="Welcome to My Portfolio" className="text-white" />
        <p className="text-xl text-gray-300 mt-4 max-w-2xl mx-auto">
          I create amazing web experiences with modern technologies
        </p>
        <button
          type="button"
          className="mt-8 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          View My Work
        </button>
      </div>
    </section>
  );
}
