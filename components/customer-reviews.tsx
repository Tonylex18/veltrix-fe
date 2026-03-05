import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Adewale O.',
    initials: 'A',
    text: 'VerifyASAP is a game changer! Got my SMS code in seconds. Super reliable.',
  },
  {
    name: 'Blessing N.',
    initials: 'B',
    text: 'I use it for airtime and data top-up daily. Best rates I\'ve found anywhere.',
  },
  {
    name: 'Chinedu K.',
    initials: 'C',
    text: 'The referral system is amazing. I\'ve earned over N10,000 already!',
  },
  {
    name: 'Fatima A.',
    initials: 'F',
    text: 'Finally a platform that actually works. Customer support is top-notch too.',
  },
]

export default function CustomerReviews() {
  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Customer <span className="text-yellow-400">Reviews</span>
          </h2>
          <p className="text-gray-400 text-lg">
            See what our users are saying.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-300 mb-6 leading-relaxed">
                &quot;{review.text}&quot;
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center">
                  <span className="text-yellow-400 font-semibold text-sm">{review.initials}</span>
                </div>
                <div>
                  <p className="text-white font-semibold">{review.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
