const express = require("express");
const AggreationSubController = require("../controller/AggreationSubController");

const router = express.Router();




// CREATE
router.post("/department/create",AggreationSubController.createDepartment);
router.post("/user/create", AggreationSubController.createUser);
router.post("/project/create", AggreationSubController.createProject);
router.post("/task/create", AggreationSubController.createTask);

router.get("/users", AggreationSubController.getUsers);
// AGGREGATION
router.get("/q1",AggreationSubController.q1)
router.get("/q2",AggreationSubController.q2)
router.get("/q3",AggreationSubController.q3)
router.get("/q4",AggreationSubController.q4)
router.get("/q5",AggreationSubController.q5)
router.get("/q6",AggreationSubController.q6)
router.get("/q7",AggreationSubController.q7)
router.get("/q8",AggreationSubController.q8)
router.get("/q9",AggreationSubController.q9)
router.get("/q10",AggreationSubController.q10)
router.get("/q11",AggreationSubController.q11)
router.get("/q12",AggreationSubController.q12)
router.get("/q13",AggreationSubController.q13)
router.get("/q14",AggreationSubController.q14)
router.get("/q15",AggreationSubController.q15)
router.get("/q16",AggreationSubController.q16)
router.get("/q17",AggreationSubController.q17)
router.get("/q18",AggreationSubController.q18)
router.get("/q19",AggreationSubController.q19)
router.get("/q20",AggreationSubController.q20)
module.exports = router;