const User = require("../models/subUser");
const Department = require("../models/depeartModel");
const Project = require("../models/projectModel");
const Task = require("../models/taskModel");

class AggregationController {
  async createDepartment(req, res) {
    try {
      const department = await Department.create(req.body);

      return res.status(201).json({
        success: true,
        data: department,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async createUser(req, res) {
    try {
      // console.log(req.body);
      const user = await User.create(req.body);

      return res.status(201).json({
        success: true,
        data: user,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async createProject(req, res) {
    try {
      const project = await Project.create(req.body);

      return res.status(201).json({
        success: true,
        data: project,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async createTask(req, res) {
    try {
      const task = await Task.create(req.body);

      return res.status(201).json({
        success: true,
        data: task,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getUsers(req, res) {
    try {
      const users = await User.find();

      return res.status(200).json({
        success: true,
        total: users.length,
        data: users,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async q1(req, res) {
    try {
      const result = await User.aggregate([
        {
          $lookup: {
            from: "departments",
            localField: "departmentId",
            foreignField: "_id",
            as: "department",
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q2(req, res) {
    try {
      const result = await User.aggregate([
        {
          $group: {
            _id: "$departmentId",
            totalUser: {
              $sum: 1,
            },
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q3(req, res) {
    try {
      const result = await User.aggregate([
        {
          $group: {
            _id: "$departmentId",
            totalEmployees: {
              $sum: 1,
            },
          },
        },
        {
          $lookup: {
            from: "departments",
            localField: "_id",
            foreignField: "_id",
            as: "department",
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q4(req, res) {
    try {
      const result = await Task.aggregate([
        {
          $group: {
            _id: "$assignedTo",
            totalTasks: {
              $sum: 1,
            },
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q5(req, res) {
    try {
      const result = await Project.aggregate([
        {
          $lookup: {
            from: "departments",
            localField: "departmentId",
            foreignField: "_id",
            as: "department",
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q6(req, res) {
    try {
      const result = await User.aggregate([
        {
          $group: {
            _id: "$departmentId",
            totalSalary: {
              $sum: "$salary",
            },
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q7(req, res) {
    try {
      const result = await Project.aggregate([
        {
          $match: {
            status: "active",
          },
        },
        {
          $group: {
            _id: "$departmentId",
            totalProjects: {
              $sum: 1,
            },
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q8(req, res) {
    try {
      const result = await Task.aggregate([
        {
          $match: {
            status: "completed",
          },
        },
        {
          $group: {
            _id: "$assignedTo",
            completedTasks: {
              $sum: 1,
            },
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q9(req, res) {
    try {
      const result = await Task.aggregate([
        {
          $match: {
            status: "completed",
          },
        },
        {
          $group: {
            _id: "$assignedTo",
            completedTasks: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            completedTasks: -1,
          },
        },
        {
          $limit: 3,
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q10(req, res) {
    try {
      const result = await Task.aggregate([
        {
          $group: {
            _id: "$projectId",
            totalHours: {
              $sum: "$hoursWorked",
            },
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q11(req, res) {
    try {
      const result = await Department.aggregate([
        {
          $lookup: {
            from: "users",
            localField: "_id",
            foreignField: "departmentId",
            as: "users",
          },
        },
        {
          $lookup: {
            from: "projects",
            localField: "_id",
            foreignField: "departmentId",
            as: "projects",
          },
        },
        {
          $project: {
            name: 1,
            totalUsers: {
              $size: "$users",
            },
            totalProjects: {
              $size: "$projects",
            },
            totalBudget: {
              $sum: "$projects.budget",
            },
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q12(req, res) {
    try {
      const result = await User.aggregate([
        {
          $lookup: {
            from: "tasks",
            localField: "_id",
            foreignField: "assignedTo",
            as: "tasks",
          },
        },
        {
          $match: {
            tasks: {
              $size: 0,
            },
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q13(req, res) {
    try {
      const result = await User.aggregate([
        {
          $group: {
            _id: "$departmentId",
            totalSalary: {
              $sum: "$salary",
            },
          },
        },
        {
          $sort: {
            totalSalary: -1,
          },
        },
        {
          $limit: 1,
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q14(req, res) {
    try {
      const result = await Task.aggregate([
        {
          $group: {
            _id: "$projectId",

            totalTasks: {
              $sum: 1,
            },

            completedTasks: {
              $sum: {
                $cond: [{ $eq: ["$status", "completed"] }, 1, 0],
              },
            },

            totalHours: {
              $sum: "$hoursWorked",
            },
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q15(req, res) {
    try {
      const result = await User.aggregate([
        {
          $group: {
            _id: {
              month: {
                $month: "$createdAt",
              },
            },
            totalUsers: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            "_id.month": 1,
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q16(req, res) {
    try {
      const result = await Task.aggregate([
        {
          $group: {
            _id: "$assignedTo",
            totalHours: {
              $sum: "$hoursWorked",
            },
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q17(req, res) {
    try {
      const result = await User.aggregate([
        {
          $group: {
            _id: "$departmentId",
            avgSalary: {
              $avg: "$salary",
            },
          },
        },
        {
          $match: {
            avgSalary: {
              $gt: 50000,
            },
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q18(req, res) {
    try {
      const result = await Project.aggregate([
        {
          $lookup: {
            from: "tasks",
            localField: "_id",
            foreignField: "projectId",
            as: "tasks",
          },
        },
        {
          $project: {
            name: 1,
            budget: 1,

            totalHoursWorked: {
              $sum: "$tasks.hoursWorked",
            },

            totalEmployees: {
              $size: {
                $setUnion: ["$tasks.assignedTo"],
              },
            },
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q19(req, res) {
    try {
      const result = await Task.aggregate([
        {
          $group: {
            _id: "$assignedTo",

            projects: {
              $addToSet: "$projectId",
            },
          },
        },
        {
          $project: {
            totalProjects: {
              $size: "$projects",
            },
          },
        },
        {
          $match: {
            totalProjects: {
              $gt: 2,
            },
          },
        },
      ]);

      return res.json({
        success: true,
        message: "product fetched succesfully",
        data: result,
      });
    } catch (error) {
      return res.status(500).json({ message: error.message });
    }
  }
  async q20(req, res) {
    try {
      const [
        totalUsers,
        totalDepartments,
        totalActiveProjects,
        totalCompletedTasks,
        salaryExpense,
      ] = await Promise.all([
        User.countDocuments(),

        Department.countDocuments(),

        Project.countDocuments({
          status: "active",
        }),

        Task.countDocuments({
          status: "completed",
        }),

        User.aggregate([
          {
            $group: {
              _id: null,
              totalSalary: {
                $sum: "$salary",
              },
            },
          },
        ]),
      ]);

      res.json({
        totalUsers,
        totalDepartments,
        totalActiveProjects,
        totalCompletedTasks,
        totalSalaryExpense: salaryExpense[0]?.totalSalary || 0,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = new AggregationController();
