const express = require('express');
const router = express.Router();


const {Patient} = require("../models");


router.post("/new", async (req, res) => {

    try{

        
        const patient = req.body;
        await Patient.create(patient);
        res.status(200).send({
            message: "Successfully Created",
        });
    }catch (error) {
        res.status(500).send({
            message:"An error occured during adding new patient",
            error,
        });
    }
    });
    router.get("/", async (req, res) => {
    try{
        const listofPatient = await Patient.findAll();
        res.status(200).json(listofPatient);
    }catch (error){
         res.status (500).send({
            message: "An error occured while retrieving Patient Data.",
            error,
    });
            }
        });
           router.put ("/:id", async (req,res) => {
               try{
                   const id = req.params.id;
                   const {name, dateofbirth, gender, contactInfo} = req.body;
                   const updatedPatient = await Patient.update(
                       {
                           name: name,
                           dateofbirth: dateofbirth,
                           gender: gender,
                           contactInfo: contactInfo,
                       },
                       {where: {id: id} }
                   );
                   res.status (200).send({
                       message: "Succesfully updated",
                       data: updatedPatient,
                   });
               }catch (error){
                   res.status (500).send ({
                       message: "An error occured when updating patient record.",
                       error,
                   });
                   }
            });
          //delete alert
                      router.delete ("/:id", async (req, res) => {
                          try{
                              const id = req.params.id;
                              const delPatient = await Patient.destroy({
                                  where: {id: id},
                              });
                              res.status(200).send({
                                  message: "Deleted Successfully",
                                  alert: delPatient,
                              });
                          }catch (error) {
                              res.status(500).send({
                                  message: "An error occured while detecting patient idea.",
                                  error,
          
                      });
                  }
              });  
module.exports = router;