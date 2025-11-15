import mongoose from 'mongoose';
const EnrollmentSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref:'Course', required:true },
  student: { type: mongoose.Schema.Types.ObjectId, ref:'User', required:true },
  purchasedAt: { type:Date, default: Date.now }
});
export default mongoose.model('Enrollment', EnrollmentSchema);