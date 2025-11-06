const express = require('express');
const router = express.Router();


const {Alert} = require("../models");


router.post("/new", async (req, res) => {

    try{

        
        const alert = req.body;
        await Alert.create(alert);
        res.status(200).send({
            message: "Successfully Created",
        });
    }catch (error) {
        res.status(500).send({
            message:"An error occured during adding new alert",
            error,
        });
    }
});
    router.get("/", async (req, res) => {
    try{
        const listofAlert = await Alert.findAll();
        res.status(200).json(listofAlert);
    }catch (error){
         res.status (500).send({
            message: "An error occured while retrieving Alert Data.",
            error,
         });
        }
    });
router.put ("/:id", async (req,res) => {
    try{
        const id = req.params.id;
        const {date, description, resolved} = req.body;
        const updatedAlert = await Alert.update(
            {
                date: date,
                description: description,
                resolved: resolved,
            },
            {where: {id: id} }
        );
        res.status (200).send({
            message: "Succesfully updated",
            data: updatedAlert,
        });
    }catch (error){
        res.status (500).send ({
            message: "An error occured when updating alert record.",
            error,
        });
    }
 });
            //delete alert
            router.delete ("/:id", async (req, res) => {
                try{
                    const id = req.params.id;
                    const delAlert = await Alert.destroy({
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