const express = require("express");
const router = express.Router();

const { VitalsCategory } = require("../models");

router.post("/new", async (req, res) => {
  try {
    const vitalscategory = req.body;
    await VitalsCategory.create(vitalscategory);
    res.status(200).send({
      message: "Successfully Created",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured during adding new vitals category",
      error,
    });
  }
});
router.get("/", async (req, res) => {
  try {
    const listofVitalsCategory = await VitalsCategory.findAll();
    res.status(200).json(listofVitalsCategory);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving Vitals Category Data.",
      error,
    });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { name, type } = req.body;
    const updatedVitalsCategory = await VitalsCategory.update(
      {
        name: name,
        type: type,
      },
      { where: { id: id } }
    );
    res.status(200).send({
      message: "sucessfully updated",
      data: updatedVitalsCategory,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured when updating vitals category record",
      error,
    });
  }
});
module.exports = router;