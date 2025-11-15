import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    projectId: {
      type: String,
      required: true,
      unique: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    start_date: {
      type: Date,
      required: true
    },
    end_date: {
      type: Date,
      required: true
    },
    budget: {
      type: Number,
      required: true
    },
    department_id: {
      type: String,
      ref: 'Department'
    },
    team: [{
      employee_id: {
        type: String,
        ref: 'Employee'
      },
      role: {
        type: String,
        required: true
      }
    }]
  },
  {
    timestamps: true
  }
);

const Project = mongoose.model("Project", projectSchema);
export default Project;