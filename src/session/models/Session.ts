import { Schema, model, Document, Types } from 'mongoose';
import { ISession } from '../interfaces/ISession.js';

const sessionSchema = new Schema<ISession>(
  {
    sessionId: { type: String, required: true, unique: true, index: true },
    userId: { type: String, required: true, index: true },
    data: { type: Schema.Types.Mixed, default: {} },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
  },
  {
    timestamps: true,
  }
);

const Session = model<ISession>('Session', sessionSchema);

export default Session;