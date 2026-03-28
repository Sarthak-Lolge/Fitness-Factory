import { useState } from 'react'
import { Star, Send, CheckCircle } from 'lucide-react'
import SectionTitle from './SectionTitle'
import Button from './Button'

export default function FeedbackForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '', rating: 0 })
  const [errors, setErrors] = useState({})
  const [hoverRating, setHoverRating] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email'
    if (!form.message.trim()) errs.message = 'Message is required'
    else if (form.message.trim().length < 20) errs.message = 'Message must be at least 20 characters'
    if (!form.rating) errs.rating = 'Please select a rating'
    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section id="feedback" className="section-padding bg-dark-900 relative overflow-hidden">
        <div className="container-custom">
          <div className="max-w-lg mx-auto text-center glass-card p-12 neon-border">
            <CheckCircle size={64} className="text-neon-green mx-auto mb-6 animate-bounce-slow" />
            <h3 className="font-display text-4xl gradient-text mb-4">THANK YOU!</h3>
            <p className="text-gray-400 mb-6">Your feedback has been received. We'll get back to you shortly!</p>
            <Button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '', rating: 0 }) }} variant="secondary">
              Submit Another
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="feedback" className="section-padding bg-dark-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-neon-green/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-orange/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <SectionTitle
          badge="Feedback"
          title="SHARE YOUR"
          highlight="EXPERIENCE"
          subtitle="Your feedback helps us improve and deliver even better service to our members."
        />

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto glass-card p-8 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
                className={`form-input ${errors.name ? 'border-red-500/60 focus:border-red-500/60' : ''}`}
              />
              {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">Email Address *</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@email.com"
                className={`form-input ${errors.email ? 'border-red-500/60 focus:border-red-500/60' : ''}`}
              />
              {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
            </div>
          </div>

          {/* Message */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-300 mb-2">Message *</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              placeholder="Share your fitness journey and experience at Fitness Factory..."
              className={`form-input resize-none ${errors.message ? 'border-red-500/60 focus:border-red-500/60' : ''}`}
            />
            <div className="flex justify-between mt-1.5">
              {errors.message ? <p className="text-xs text-red-400">{errors.message}</p> : <span />}
              <span className="text-xs text-gray-600">{form.message.length} chars</span>
            </div>
          </div>

          {/* Rating */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-300 mb-3">Your Rating *</label>
            <div className="flex gap-2 items-center">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  onClick={() => { setForm(prev => ({ ...prev, rating: star })); if (errors.rating) setErrors(prev => ({ ...prev, rating: '' })) }}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="group transition-transform duration-150 hover:scale-125"
                >
                  <Star
                    size={32}
                    className={`transition-colors duration-150 ${
                      star <= (hoverRating || form.rating)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-600'
                    }`}
                  />
                </button>
              ))}
              {form.rating > 0 && (
                <span className="ml-3 text-sm text-gray-400">
                  {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent!'][form.rating]}
                </span>
              )}
            </div>
            {errors.rating && <p className="mt-1.5 text-xs text-red-400">{errors.rating}</p>}
          </div>

          {/* Submit */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full justify-center group"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                Submit Feedback
              </>
            )}
          </Button>
        </form>
      </div>
    </section>
  )
}
