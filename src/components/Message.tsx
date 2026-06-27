import React from 'react';
import ScrollReveal from './ScrollReveal';
import { Mail, Heart } from 'lucide-react';

interface MessageProps {
  isDarkMode: boolean;
}

export default function Message({ isDarkMode }: MessageProps) {
  return (
    <section id="message" className="py-24 relative max-w-4xl mx-auto px-6 overflow-hidden">
      {/* Decorative background glows */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[300px] h-[300px] bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <ScrollReveal animation="fade-up" delay={100}>
        <div className="text-center mb-16">
          <h2 className="font-outfit text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            A Special{' '}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 bg-clip-text text-transparent">
              Message
            </span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-purple-500 mx-auto rounded-full" />
        </div>
      </ScrollReveal>

      <ScrollReveal animation="scale-up" delay={150}>
        <div
          className={`relative p-8 sm:p-12 md:p-16 rounded-3xl overflow-hidden transition-all duration-500 shadow-2xl ${
            isDarkMode
              ? 'glass-panel border-white/5 text-gray-200'
              : 'glass-panel-light border-pink-100 text-gray-800 bg-white/95'
          }`}
        >
          {/* Letter Head Indicator */}
          <div className="flex justify-between items-center border-b border-pink-500/15 pb-6 mb-8">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-pink-500" />
              <span className={`font-mono text-xs uppercase tracking-widest ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Personal Letter
              </span>
            </div>
            <div className="flex items-center gap-1 text-pink-500">
              <Heart className="w-4 h-4 fill-current animate-pulse" />
              <span className="font-mono text-xs font-bold">1 Year</span>
            </div>
          </div>

          {/* Letter Body (Cursive / Handwritten feel) */}
          <div className="space-y-6 text-xl sm:text-2xl leading-loose font-serif italic text-glow-pink">
            <h3 className="font-outfit not-italic text-2xl sm:text-3xl font-extrabold text-pink-500 mb-6">
              Dear Anchal ❤️,
            </h3>

            {/* 
              KRISH: EDIT THE ENTIRE MESSAGE BELOW!
              Write your personalized, handwritten-style letter inside these paragraphs.
            */}
            <p className="indent-8">
              Writing this to you brings back a flood of the sweetest memories we have compiled over this beautiful past year. 
              I still remember our very first conversation, completely unaware of how incredibly important and precious you would become to me in such a short span of time. 
              They say time flies when you are having fun, and this past year is living proof of that—365 days have vanished, leaving behind a treasure chest of smiles, warm comfort, and unbreakable trust.
            </p>

            <p className="indent-8">
              Thank you for listening to my endless, repetitive rants without any judgment, for matching my absolute level of craziness, 
              and for being the calm anchor whenever life got chaotic. No matter how tough things seemed, knowing that I had a friend as authentic, 
              sweet, and loyal as you made every hurdle seem so small. You are a rare soul, and I am genuinely blessed to call you my best friend.
            </p>

            <p className="indent-8">
              As we celebrate this beautiful 1-year anniversary of our friendship, I want to thank you for simply being you. 
              I promise to always keep making you laugh, to stand as your strongest shield, and to celebrate every beautiful milestone of your life. 
              Here is to our wonderful bond, our infinite late-night jokes, and a lifetime of happiness ahead of us!
            </p>
            {/* KRISH: END OF MESSAGE EDIT BLOCK */}

            {/* Sign off */}
            <div className="mt-12 pt-6 border-t border-pink-500/10 flex flex-col items-end">
              <span className={`font-mono text-xs uppercase not-italic tracking-wider mb-2 ${
                isDarkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                With endless love & gratitude,
              </span>
              <span className="font-outfit not-italic text-2xl font-black bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Krish
              </span>
            </div>
          </div>

          {/* Wax seal heart icon watermark */}
          <div className="absolute bottom-8 left-8 text-pink-500/5 select-none pointer-events-none">
            <Heart className="w-40 h-40 fill-current" />
          </div>

        </div>
      </ScrollReveal>
    </section>
  );
}
