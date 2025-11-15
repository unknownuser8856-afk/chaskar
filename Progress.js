import mongoose from 'mongoose';
const ProgressSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref:'Course', required:true },
  student: { type: mongoose.Schema.Types.ObjectId, ref:'User', required:true },
  lesson: { type: mongoose.Schema.Types.Mixed },
  completed: { type:Boolean, default:false },
  updatedAt: { type:Date, default: Date.now }
});
ProgressSchema.index({ course:1, student:1, lesson:1 }, { unique:true });
export default mongoose.model('Progress', ProgressSchema);