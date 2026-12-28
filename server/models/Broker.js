import mongoose from 'mongoose';

const brokerSchema = new mongoose.Schema(
  {
    refId: String,
    brokerName: { type: String, required: true },
    brokerage: String,
    license: String,
    email: { type: String, required: true },
    phone: { type: String, required: true },
    brokerType: String,
    requestType: String,
    clientArea: String,
    notes: String,
    attachments: [{ name: String, size: Number, type: String, preview: String }],
    language: { type: String, default: 'en' },
    status: { type: String, default: 'new' }
  },
  { timestamps: true }
);

export default mongoose.model('Broker', brokerSchema);
