// controllers/import.controller.js
import { XMLParser } from "fast-xml-parser";
import multer from "multer";
import Employee from "../models/Employee.js";
import Department from "../models/Department.js";
import Project from "../models/Project.js";

// Configure multer for file upload
const storage = multer.memoryStorage();
export const upload = multer({ storage: storage });

// ==================== Import Employees ====================
export const importEmployeesFromXML = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const xmlData = req.file.buffer.toString("utf-8");

    const parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: "",
      removeNSPrefix: true, // Remove namespace prefix
      parseAttributeValue: true,
    });

    const json = parser.parse(xmlData);

    // Access the root element (employees)
    const root = json.employees;

    if (!root || !root.employee) {
      return res.status(400).json({
        message: "Invalid XML: No employees found."
      });
    }

    let employees = root.employee;
    if (!Array.isArray(employees)) employees = [employees];

    const formatted = employees.map(e => {
      const managerId =
        typeof e.manager_id === "string" && e.manager_id.trim() !== ""
          ? e.manager_id.trim()
          : null;

      return {
        employeeId: e.id,
        name: e.n,
        email: e.email,
        position: e.position,
        salary: Number(e.salary),
        phone: e.phone,
        hire_date: new Date(e.hire_date),
        department_id: e.department_id,
        manager_id: managerId
      };
    });

    // Clear existing employees (optional - comment out if you want to keep existing)
    // await Employee.deleteMany({});

    // Insert with error handling for duplicates
    const results = await Employee.insertMany(formatted, { 
      ordered: false,
      lean: true 
    }).catch(err => {
      if (err.code === 11000) {
        // Handle duplicate key errors
        return { acknowledged: true, insertedCount: 0 };
      }
      throw err;
    });

    res.status(201).json({
      message: "Employees imported successfully.",
      count: formatted.length,
      inserted: results.insertedCount || formatted.length
    });
  } catch (error) {
    console.error("Import error:", error);
    return res.status(500).json({ 
      message: "Import failed",
      error: error.message 
    });
  }
};

// ==================== Import Departments ====================
export const importDepartmentsFromXML = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const xmlData = req.file.buffer.toString("utf-8");

    const parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: "",
      removeNSPrefix: true,
      parseAttributeValue: true,
    });

    const json = parser.parse(xmlData);
    const root = json.departments;

    if (!root || !root.department) {
      return res.status(400).json({
        message: "Invalid XML: No departments found."
      });
    }

    let departments = root.department;
    if (!Array.isArray(departments)) departments = [departments];

    const formatted = departments.map(d => ({
      departmentId: d.id,
      name: d.n,
      manager_id: d.manager_id,
      location: d.location,
      budget: Number(d.budget)
    }));

    // Clear existing departments (optional)
    // await Department.deleteMany({});

    const results = await Department.insertMany(formatted, { 
      ordered: false,
      lean: true 
    }).catch(err => {
      if (err.code === 11000) {
        return { acknowledged: true, insertedCount: 0 };
      }
      throw err;
    });

    res.status(201).json({
      message: "Departments imported successfully.",
      count: formatted.length,
      inserted: results.insertedCount || formatted.length
    });
  } catch (error) {
    console.error("Import error:", error);
    return res.status(500).json({ 
      message: "Import failed",
      error: error.message 
    });
  }
};

// ==================== Import Projects ====================
export const importProjectsFromXML = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const xmlData = req.file.buffer.toString("utf-8");

    const parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: "",
      removeNSPrefix: true,
      parseAttributeValue: true,
    });

    const json = parser.parse(xmlData);
    const root = json.projects;

    if (!root || !root.project) {
      return res.status(400).json({
        message: "Invalid XML: No projects found."
      });
    }

    let projects = root.project;
    if (!Array.isArray(projects)) projects = [projects];

    const formatted = projects.map(p => {
      let team = p.team.member;
      if (!Array.isArray(team)) team = [team];

      return {
        projectId: p.id,
        name: p.n,
        description: p.description,
        start_date: new Date(p.start_date),
        end_date: new Date(p.end_date),
        budget: Number(p.budget),
        department_id: p.department_id,
        team: team.map(m => ({
          employee_id: m.employee_id,
          role: m.role
        }))
      };
    });

    // Clear existing projects (optional)
    // await Project.deleteMany({});

    const results = await Project.insertMany(formatted, { 
      ordered: false,
      lean: true 
    }).catch(err => {
      if (err.code === 11000) {
        return { acknowledged: true, insertedCount: 0 };
      }
      throw err;
    });

    res.status(201).json({
      message: "Projects imported successfully.",
      count: formatted.length,
      inserted: results.insertedCount || formatted.length
    });
  } catch (error) {
    console.error("Import error:", error);
    return res.status(500).json({ 
      message: "Import failed",
      error: error.message 
    });
  }
};

// ==================== Import All Data ====================
export const importAllData = async (req, res) => {
  try {
    // This would need multiple files or a combined XML
    // For now, return a message
    res.status(501).json({
      message: "Import all data not implemented. Please import each type separately."
    });
  } catch (error) {
    return res.status(500).json({ 
      message: "Import failed",
      error: error.message 
    });
  }
};
