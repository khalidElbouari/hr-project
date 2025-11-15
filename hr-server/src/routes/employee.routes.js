// routes/employee.routes.js
import express from "express";
import Employee from "../models/Employee.js";
import Department from "../models/Department.js";
import { authMiddleware } from "../auth/auth.middleware.js";
import { 
  importEmployeesFromXML,
  importDepartmentsFromXML,
  importProjectsFromXML,
  importAllData
} from "../controllers/import.controller.js";

const router = express.Router();

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

const normalizeManagerId = (value) =>
  typeof value === "string" ? value.trim() : typeof value === "number" ? `${value}` : "";

const validateManagerAssignment = async (managerEmployeeId, employeeIdentifier = null) => {
  const normalizedManagerId = normalizeManagerId(managerEmployeeId);

  if (!normalizedManagerId) {
    return { error: null, value: null };
  }

  const normalizedEmployeeId = normalizeManagerId(employeeIdentifier);

  if (normalizedEmployeeId && normalizedManagerId === normalizedEmployeeId) {
    return { error: "An employee cannot be their own manager" };
  }

  const managerExists = await Employee.exists({ employeeId: normalizedManagerId });
  if (!managerExists) {
    return { error: "Selected manager does not exist" };
  }

  return { error: null, value: normalizedManagerId };
};

const validateObjectIdParam = (req, res, next) => {
  if (!objectIdRegex.test(req.params.id)) {
    return res.status(400).json({ message: "Invalid employee ID" });
  }
  next();
};

// ==================== EMPLOYEES ====================
router.get("/", authMiddleware, async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: "Error fetching employees" });
  }
});

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { error: managerValidationError, value: normalizedManager } = await validateManagerAssignment(
      req.body.manager_id,
      req.body.employeeId
    );
    if (managerValidationError) {
      return res.status(400).json({ message: managerValidationError });
    }

    req.body.manager_id = normalizedManager;

    const newEmployee = new Employee(req.body);
    const savedEmployee = await newEmployee.save();
    res.status(201).json(savedEmployee);
  } catch (error) {
    console.error("Error adding employee:", error);
    res.status(400).json({ 
      message: "Error adding employee",
      error: error.message 
    });
  }
});

// ==================== DEPARTMENTS ====================
router.get("/departments", authMiddleware, async (req, res) => {
  try {
    const departments = await Department.find();
    res.json(departments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching departments" });
  }
});

router.get("/departments/:id", authMiddleware, async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);
    if (!department) {
      return res.status(404).json({ message: "Department not found" });
    }
    res.json(department);
  } catch (error) {
    res.status(500).json({ message: "Error fetching department" });
  }
});

router.post("/departments", authMiddleware, async (req, res) => {
  try {
    const newDept = new Department(req.body);
    const savedDept = await newDept.save();
    res.status(201).json(savedDept);
  } catch (error) {
    console.error("Error adding department:", error);
    res.status(400).json({ 
      message: "Error adding department",
      error: error.message 
    });
  }
});

router.put("/departments/:id", authMiddleware, async (req, res) => {
  try {
    const updatedDept = await Department.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedDept) {
      return res.status(404).json({ message: "Department not found" });
    }
    res.json(updatedDept);
  } catch (error) {
    res.status(400).json({ message: "Error updating department" });
  }
});

router.delete("/departments/:id", authMiddleware, async (req, res) => {
  try {
    const deletedDept = await Department.findByIdAndDelete(req.params.id);
    if (!deletedDept) {
      return res.status(404).json({ message: "Department not found" });
    }
    res.json({ message: "Department deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting department" });
  }
});

// ==================== PROJECTS ====================
router.get("/projects", authMiddleware, async (req, res) => {
  try {
    const Project = (await import("../models/Project.js")).default;
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Error fetching projects" });
  }
});

router.get("/projects/:id", authMiddleware, async (req, res) => {
  try {
    const Project = (await import("../models/Project.js")).default;
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: "Error fetching project" });
  }
});

router.post("/projects", authMiddleware, async (req, res) => {
  try {
    const Project = (await import("../models/Project.js")).default;
    const newProject = new Project(req.body);
    const savedProject = await newProject.save();
    res.status(201).json(savedProject);
  } catch (error) {
    console.error("Error adding project:", error);
    res.status(400).json({ 
      message: "Error adding project",
      error: error.message 
    });
  }
});

router.put("/projects/:id", authMiddleware, async (req, res) => {
  try {
    const Project = (await import("../models/Project.js")).default;
    const updatedProject = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedProject) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(updatedProject);
  } catch (error) {
    res.status(400).json({ message: "Error updating project" });
  }
});

router.delete("/projects/:id", authMiddleware, async (req, res) => {
  try {
    const Project = (await import("../models/Project.js")).default;
    const deletedProject = await Project.findByIdAndDelete(req.params.id);
    if (!deletedProject) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting project" });
  }
});

// ==================== IMPORT ROUTES ====================
import { upload } from "../controllers/import.controller.js";

router.post("/import-xml", authMiddleware, upload.single("file"), importEmployeesFromXML);
router.post("/import-departments-xml", authMiddleware, upload.single("file"), importDepartmentsFromXML);
router.post("/import-projects-xml", authMiddleware, upload.single("file"), importProjectsFromXML);
router.post("/import-all-xml", authMiddleware, upload.single("file"), importAllData);

// ==================== RELATIONSHIPS ====================
// Get employees by department
router.get("/departments/:deptId/employees", authMiddleware, async (req, res) => {
  try {
    const employees = await Employee.find({ department_id: req.params.deptId });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: "Error fetching department employees" });
  }
});

// Get projects by department
router.get("/departments/:deptId/projects", authMiddleware, async (req, res) => {
  try {
    const Project = (await import("../models/Project.js")).default;
    const projects = await Project.find({ department_id: req.params.deptId });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: "Error fetching department projects" });
  }
});

// Get employee with department info
router.get("/:id/details", authMiddleware, validateObjectIdParam, async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const department = await Department.findOne({ departmentId: employee.department_id });

    res.json({
      employee,
      department
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching employee details" });
  }
});

// ==================== EMPLOYEES BY ID ====================
router.get("/:id", authMiddleware, validateObjectIdParam, async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: "Error fetching employee" });
  }
});

router.put("/:id", authMiddleware, validateObjectIdParam, async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const { error: managerValidationError, value: normalizedManager } = await validateManagerAssignment(
      req.body.manager_id,
      req.body.employeeId || employee.employeeId
    );
    if (managerValidationError) {
      return res.status(400).json({ message: managerValidationError });
    }

    req.body.manager_id = normalizedManager;

    Object.assign(employee, req.body);
    const updatedEmployee = await employee.save();
    res.json(updatedEmployee);
  } catch (error) {
    res.status(400).json({ message: "Error updating employee" });
  }
});

router.delete("/:id", authMiddleware, validateObjectIdParam, async (req, res) => {
  try {
    const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);
    if (!deletedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting employee" });
  }
});

export default router;
