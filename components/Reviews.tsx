
import React from 'react';

const reviews = [
  {
    name: "Alex Johnson",
    handle: "@alexj_gaming",
    comment: "Thought this was a scam at first but I actually got the $50 Amazon card after watching a few TikToks. Best 2 minutes of my life! lol",
    rating: 5,
    avatar: "https://picsum.photos/seed/1/100/100"
  },
  {
    name: "Sarah Miller",
    handle: "@sarah_vibes",
    comment: "Worked perfectly! Make sure you follow the steps correctly. I had to scroll for about a minute then the code appeared on my screen.",
    rating: 5,
    avatar: "https://picsum.photos/seed/2/100/100"
  },
  {
    name: "Marcus K.",
    handle: "@marcus_tech",
    comment: "Got my 2000 Robux today. If you're bored and want free credits, this is the way to go.",
    rating: 4,
    avatar: "https://picsum.photos/seed/3/100/100"
  },
  {
    name: "Jessica Lee",
    handle: "@jess_daily",
    comment: "Super fast and easy. The instructions were very clear. Thanks for the PSN credit!",
    rating: 5,
    avatar: "https://picsum.photos/seed/4/100/100"
  }
];

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-[#050505]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Users Feedback</h2>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[1, 2, 3, 4, 5].map(i => (
              <svg key={i} className="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <p className="text-gray-400">Rated 4.9/5 based on 12,000+ claims.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, idx) => (
            <div key={idx} className="p-6 rounded-3xl glass border border-white/5 hover:-translate-y-1 transition-transform">
              <div className="flex items-center gap-3 mb-4">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full border border-white/20" />
                <div>
                  <h4 className="font-bold text-sm">{review.name}</h4>
                  <p className="text-xs text-[#00f2ea]">{review.handle}</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm italic leading-relaxed">"{review.comment}"</p>
              <div className="mt-4 text-[10px] text-gray-500 uppercase font-bold tracking-widest">Verified Claim</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
