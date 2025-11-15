import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
  {
    departmentId: {
      type: String,
      required: true,
      unique: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    manager_id: {
      type: String,
      ref: 'Employee'
    },
    location: {
      type: String,
      required: true
    },
    budget: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

const Department = mongoose.model("Department", departmentSchema);
export default Department;