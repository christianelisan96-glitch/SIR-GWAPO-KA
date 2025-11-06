
const express = require('express');
const router = express.Router();


const {HealthRecord} = require("../models");


router.post("/new", async (req, res) => {

    try{

        
        const healthrecord = req.body;
        await HealthRecord.create(healthrecord);
        res.status(200).send({
            message: "George Successfully Created",
        });
    }catch (error) {
        res.status(500).send({
            message:"An error occured during adding new Health Record",
            error,
        });
    }
    });
    router.get("/", async (req, res) => {
    try{
        const listofHealthRecord = await HealthRecord.findAll();
        res.status(200).json(listofHealthRecord);
    }catch (error){
         res.status (500).send({
            message: "An error occured while retrieving Health Record Data.",
            error,
            });
        }
    });
       router.put ("/:id", async (req,res) => {
           try{
               const id = req.params.id;
               const {value, date} = req.body;
               const updatedHealthRecord = await HealthRecord.update(
                   {
                       value: value,
                       date: date,
                   },
                   {where: {id: id} }
               );
               res.status (200).send({
                   message: "Succesfully updated",
                   data: updatedHealthRecord,
               });
           }catch (error){
               res.status (500).send ({
                   message: "An error occured when updating health record.",
                   error,
               });
               }
           });

           //delete alert
                       router.delete ("/:id", async (req, res) => {
                           try{
                               const id = req.params.id;
                               const delAlert = await HealthRecord.destroy({
                                   where: {id: id},
                               });
                               res.status(200).send({
                                   message: "Deleted Successfully",
                                   alert: delAlert,
                               });
                           }catch (error) {
                               res.status(500).send({
                                   message: "An error occured while detecting alert idea.",
                                   error,
           
                       });
                   }
               });
            module.exports = router;
