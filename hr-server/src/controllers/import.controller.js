// controllers/import.controller.js
import { XMLParser } from "fast-xml-parser";
import multer from "multer";
import path from "path";

import Employee from "../models/Employee.js";
import Department from "../models/Department.js";
import Project from "../models/Project.js";

import { validateXMLWithXSD } from "../utils/xmlValidator.js";

// Multer
const storage = multer.memoryStorage();
export const upload = multer({ storage });

// XML Parser
const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "",
  removeNSPrefix: true,
  parseAttributeValue: true,
});

// ==================== Import Employees ====================
export const importEmployeesFromXML = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const xmlData = req.file.buffer.toString("utf-8");

    // 🔹 VALIDATION XSD
    try {
      await validateXMLWithXSD(xmlData, "employees.xsd");
    } catch (err) {
      return res.status(400).json({
        message: "XML does not respect employees.xsd",
        details: err.message,
      });
    }

    const json = parser.parse(xmlData);
    const root = json.employees;

    if (!root || !root.employee)
      return res.status(400).json({ message: "Invalid XML: No employees found" });

    let employees = Array.isArray(root.employee) ? root.employee : [root.employee];

    const formatted = employees.map(e => ({
      employeeId: e.id,
      name: e.n,
      email: e.email,
      position: e.position,
      salary: Number(e.salary),
      phone: e.phone,
      hire_date: new Date(e.hire_date),
      department_id: e.department_id,
      manager_id: e.manager_id || null
    }));

    const results = await Employee.insertMany(formatted, {
      ordered: false,
      lean: true
    }).catch(err => {
      if (err.code === 11000) return { acknowledged: true, insertedCount: 0 };
      throw err;
    });

    res.status(201).json({
      message: "Employees imported successfully.",
      count: formatted.length,
      inserted: results.insertedCount ?? formatted.length
    });

  } catch (error) {
    console.error("Import error:", error);
    res.status(500).json({ message: "Import failed", error: error.message });
  }
};

// ==================== Import Departments ====================
export const importDepartmentsFromXML = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const xmlData = req.file.buffer.toString("utf-8");

    // 🔹 VALIDATION XSD
    try {
      await validateXMLWithXSD(xmlData, "departments.xsd");
    } catch (err) {
      return res.status(400).json({
        message: "XML does not respect departments.xsd",
        details: err.message,
      });
    }

    const json = parser.parse(xmlData);
    const root = json.departments;

    if (!root || !root.department)
      return res.status(400).json({ message: "Invalid XML: No departments found" });

    let departments = Array.isArray(root.department) ? root.department : [root.department];

    const formatted = departments.map(d => ({
      departmentId: d.id,
      name: d.n,
      manager_id: d.manager_id,
      location: d.location,
      budget: Number(d.budget)
    }));

    const results = await Department.insertMany(formatted, {
      ordered: false,
      lean: true
    }).catch(err => {
      if (err.code === 11000) return { acknowledged: true, insertedCount: 0 };
      throw err;
    });

    res.status(201).json({
      message: "Departments imported successfully.",
      count: formatted.length,
      inserted: results.insertedCount ?? formatted.length
    });

  } catch (error) {
    console.error("Import error:", error);
    res.status(500).json({ message: "Import failed", error: error.message });
  }
};

// ==================== Import Projects ====================
export const importProjectsFromXML = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const xmlData = req.file.buffer.toString("utf-8");

    // 🔹 VALIDATION XSD
    try {
      await validateXMLWithXSD(xmlData, "projects.xsd");
    } catch (err) {
      return res.status(400).json({
        message: "XML does not respect projects.xsd",
        details: err.message,
      });
    }

    const json = parser.parse(xmlData);
    const root = json.projects;

    if (!root || !root.project)
      return res.status(400).json({ message: "Invalid XML: No projects found" });

    let projects = Array.isArray(root.project) ? root.project : [root.project];

    const formatted = projects.map(p => {
      let team = p.team?.member || [];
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

    const results = await Project.insertMany(formatted, {
      ordered: false,
      lean: true
    }).catch(err => {
      if (err.code === 11000) return { acknowledged: true, insertedCount: 0 };
      throw err;
    });

    res.status(201).json({
      message: "Projects imported successfully.",
      count: formatted.length,
      inserted: results.insertedCount ?? formatted.length
    });

  } catch (error) {
    console.error("Import error:", error);
    res.status(500).json({ message: "Import failed", error: error.message });
  }
};

// ==================== Import All Data ====================
export const importAllData = async (req, res) => {
  res.status(501).json({
    message: "Import all data not implemented. Please import each type separately."
  });
};
