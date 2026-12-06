import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ImagePlus, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, IMAGES } from '../data/catalog';
import { RoutePath } from '../components/Header';
import { MediaImage } from '../components/MediaFrame';

interface CustomOrderViewProps {
  navigate: (next: RoutePath) => void;
}

const STEPS = ['Your piece', 'The details', 'Your budget', 'Inspiration', 'About you'];
const PIECE_TYPES = ['Sofa', 'Bed', 'Dining table', 'Wardrobe', 'TV console', 'Office furniture', 'Other'];
const BUDGET_TIERS = ['₦100k–₦300k', '₦300k–₦500k', '₦500k–₦1m', '₦1m+'];

export function CustomOrderView({ navigate }: CustomOrderViewProps) {
  const [step, setStep] = useState(0);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    type: 'Sofa',
    message: '',
    dimensions: '',
    material: '',
    colour: '',
    quantity: '1',
    budget: '₦300k–₦500k',
    image: '',
    name: '',
    phone: '',
    email: '',
  });

  const updateField = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError('');
  };

  const handleNext = () => {
    if (step === 1 && form.message.trim().length < 5) {
      setError('Please describe what you have in mind so our craftspeople can advise.');
      return;
    }
    if (step === 4) {
      if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
        setError('Please enter your name, phone/WhatsApp, and email address.');
        return;
      }
      const ref = `FC-BESPOKE-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedRef(ref);
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };

  if (submittedRef) {
    const summaryText = `Hello Furniture City, I submitted custom furniture request ${submittedRef}. Piece: ${form.type}, Budget: ${form.budget}, Material: ${form.material || 'Studio recommendation'}. Notes: ${form.message}`;
    return (
      <div className="max-w-xl mx-auto py-20 px-[5%] text-center">
        <CheckCircle2 size={44} className="mx-auto text-(--success)" />
        <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground) mt-5">
          Request received · {submittedRef}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium mt-3 mb-4">
          One of a kind, on its way.
        </h1>
        <p className="text-xs sm:text-[13px] text-(--muted-foreground) leading-relaxed mb-7">
          Thank you, {form.name}. Our Katampe studio team will review your {form.type.toLowerCase()} brief and reach out with timber samples, drawings, and timeline estimates.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={getWhatsAppUrl(summaryText)}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-3 bg-(--success) text-white text-xs font-medium inline-flex items-center gap-2"
          >
            <MessageCircle size={15} />
            <span>Continue on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="px-5 py-3 border border-(--border) text-xs font-medium hover:bg-(--secondary) cursor-pointer"
          >
            Explore the collection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="px-[5%] pt-12 pb-8">
        <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
          Your ideas. Our craft.
        </p>
        <h1 className="font-display text-5xl sm:text-6xl font-medium mt-3 mb-3">
          Made for you.
        </h1>
        <p className="text-xs sm:text-[13px] text-(--muted-foreground) max-w-md leading-relaxed">
          For the unusual corner. The exact shade. The piece you haven’t found yet.
        </p>
      </div>

      <div className="px-[5%] pb-16 grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-14 items-start">
        <div>
          {/* Stepper */}
          <div className="flex items-start mb-9">
            {STEPS.map((label, idx) => (
              <div key={label} className="flex-1 flex flex-col gap-2 relative">
                {idx < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="h-px bg-(--border) absolute top-3.5 left-7 right-0"
                  />
                )}
                <span
                  className={`w-7 h-7 rounded-full border text-[11px] grid place-items-center relative z-10 tabular-nums transition-colors ${
                    idx <= step
                      ? 'bg-(--primary) text-(--primary-foreground) border-(--primary)'
                      : 'bg-(--background) text-(--muted-foreground) border-(--border)'
                  }`}
                >
                  {idx + 1}
                </span>
                <span
                  className={`text-[10px] hidden sm:block ${
                    idx <= step ? 'text-(--foreground) font-medium' : 'text-(--muted-foreground)'
                  }`}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-medium mb-6">
            {[
              'What shall we make?',
              'It’s all in the details.',
              'A budget to work with.',
              'Show us what inspires you.',
              'Let’s get acquainted.',
            ][step]}
          </h2>

          {step === 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PIECE_TYPES.map((item) => {
                const chosen = form.type === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => updateField('type', item)}
                    className={`h-14 px-4 border flex items-center justify-between text-xs transition-colors cursor-pointer ${
                      chosen
                        ? 'border-(--primary) bg-(--secondary) font-medium text-(--foreground)'
                        : 'border-(--border) bg-(--card) text-(--foreground) hover:bg-(--secondary)/50'
                    }`}
                  >
                    <span>{item}</span>
                    <span>{chosen ? <Check size={15} /> : '+'}</span>
                  </button>
                );
              })}
            </div>
          )}

          {step === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="sm:col-span-2 flex flex-col gap-1.5 text-xs">
                <span>Tell us about your piece</span>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="A comfortable sofa tailored for an Abuja apartment living room..."
                  className="bg-(--card) border border-(--border) p-3 outline-none focus:border-(--primary)"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs">
                <span>Dimensions (cm or inches)</span>
                <input
                  type="text"
                  value={form.dimensions}
                  onChange={(e) => updateField('dimensions', e.target.value)}
                  placeholder="e.g. 220 × 90 × 78 cm"
                  className="bg-(--card) border border-(--border) p-3 outline-none focus:border-(--primary)"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs">
                <span>Preferred material</span>
                <select
                  value={form.material}
                  onChange={(e) => updateField('material', e.target.value)}
                  className="bg-(--card) border border-(--border) p-3 outline-none focus:border-(--primary)"
                >
                  <option value="">Help me choose</option>
                  {['Solid oak', 'Walnut', 'Mahogany', 'Teak', 'Upholstered fabric', 'Other'].map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-xs">
                <span>Colour / finish</span>
                <input
                  type="text"
                  value={form.colour}
                  onChange={(e) => updateField('colour', e.target.value)}
                  placeholder="Natural oak, warm walnut..."
                  className="bg-(--card) border border-(--border) p-3 outline-none focus:border-(--primary)"
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs">
                <span>Quantity</span>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={form.quantity}
                  onChange={(e) => updateField('quantity', e.target.value)}
                  className="bg-(--card) border border-(--border) p-3 outline-none focus:border-(--primary) tabular-nums"
                />
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {BUDGET_TIERS.map((tier) => {
                const chosen = form.budget === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => updateField('budget', tier)}
                    className={`h-14 px-4 border flex items-center justify-between text-xs tabular-nums transition-colors cursor-pointer ${
                      chosen
                        ? 'border-(--primary) bg-(--secondary) font-medium text-(--foreground)'
                        : 'border-(--border) bg-(--card) text-(--foreground) hover:bg-(--secondary)/50'
                    }`}
                  >
                    <span>{tier}</span>
                    {chosen && <Check size={15} />}
                  </button>
                );
              })}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <label className="flex flex-col gap-2 text-xs">
                <span className="inline-flex items-center gap-2 font-medium">
                  <ImagePlus size={16} /> Add a reference image (optional)
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    if (file.size > 2097152) {
                      setError('Choose an image smaller than 2 MB.');
                      return;
                    }
                    const reader = new FileReader();
                    reader.onload = () => {
                      if (typeof reader.result === 'string') {
                        updateField('image', reader.result);
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                  className="bg-(--card) border border-(--border) p-3 text-xs"
                />
              </label>
              <p className="text-[11px] text-(--muted-foreground)">JPG, PNG or WebP · up to 2 MB</p>
              {form.image && (
                <img
                  src={form.image}
                  alt="Your inspiration reference"
                  className="max-h-56 object-contain border border-(--border)"
                />
              )}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              {[
                { key: 'name' as const, label: 'Full name', type: 'text' },
                { key: 'phone' as const, label: 'Phone / WhatsApp', type: 'tel' },
                { key: 'email' as const, label: 'Email address', type: 'email' },
              ].map((field) => (
                <label key={field.key} className="flex flex-col gap-1.5 text-xs">
                  <span>{field.label}</span>
                  <input
                    type={field.type}
                    value={form[field.key]}
                    onChange={(e) => updateField(field.key, e.target.value)}
                    className="bg-(--card) border border-(--border) p-3 outline-none focus:border-(--primary)"
                  />
                </label>
              ))}
            </div>
          )}

          {error && (
            <p role="alert" className="text-xs text-(--destructive) mt-4">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between mt-8">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="px-4 py-2.5 text-xs inline-flex items-center gap-2 text-(--muted-foreground) hover:text-(--foreground) disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-3 bg-(--primary) text-(--primary-foreground) text-xs font-medium inline-flex items-center gap-2 hover:opacity-90 cursor-pointer"
            >
              <span>{step === 4 ? 'Request a quote' : 'Continue'}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Studio Aside */}
        <aside className="bg-(--secondary) border border-(--border)">
          <div className="aspect-[4/3] overflow-hidden">
            <MediaImage
              src={IMAGES.craftWorkshop}
              alt="Handcrafting custom furniture in our Abuja workshop"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6">
            <p className="text-[10px] uppercase tracking-[0.18em] text-(--muted-foreground)">
              A conversation, not a commitment
            </p>
            <h3 className="font-display text-3xl font-medium mt-2 mb-3">
              One of a kind.
              <br />
              Just like your home.
            </h3>
            <p className="text-xs text-(--muted-foreground) leading-relaxed mb-5">
              Share your vision. Our Abuja studio will refine proportions, source the right timber and upholstery, and bring it to life.
            </p>
            <a
              href={getWhatsAppUrl('Hello Furniture City, I would like to discuss custom furniture for my space.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 pb-1 border-b border-(--foreground) text-xs hover:text-(--primary) hover:border-(--primary)"
            >
              <MessageCircle size={14} className="text-(--success)" />
              <span>Speak with our studio on WhatsApp</span>
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
