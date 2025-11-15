import mongoose from 'mongoose';
const LessonSchema = new mongoose.Schema({
  title: String,
  description: String,
  videoUrl: String,
  duration: Number,
  order: Number,
  createdAt: { type:Date, default: Date.now }
});
const CourseSchema = new mongoose.Schema({
  title: { type:String, required:true },
  description: String,
  price: { type:Number, default:0 },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref:'User', required:true },
  lessons: [LessonSchema],
  category: String,
  tags: [String],
  published: { type:Boolean, default:false },
  createdAt: { type:Date, default: Date.now }
});
export default mongoose.model('Course', CourseSchema);