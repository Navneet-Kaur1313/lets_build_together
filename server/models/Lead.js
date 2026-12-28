import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    refId: String,
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    city: String,
    propertyType: { type: String, default: 'residential' },
    service: String,
    budget: String,
    timeline: String,
    message: String,
    attachments: [{ name: String, size: Number, type: String, preview: String }],
    source: { type: String, default: 'quote' }, // 'quote' | 'contact' | 'owner'
    language: { type: String, default: 'en' },
    status: { type: String, default: 'new' } // 'new' | 'contacted' | 'scheduled' | 'closed'
  },
  { timestamps: true }
);

export default mongoose.model('Lead', leadSchema);
