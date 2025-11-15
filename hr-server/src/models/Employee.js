import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  employeeId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  position: { type: String, required: true },
  salary: { type: Number, required: true },
  phone: { type: String, required: true },
  hire_date: { type: Date, required: true },
  department_id: { type: String, required: true },
  manager_id: {
    type: String,
    ref: "Employee",
    default: null
  }
});

export default mongoose.model("Employee", employeeSchema);
