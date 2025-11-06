module.exports = (sequelize,Datatypes) =>{
    const Alert = sequelize.define ("Alert", {
       
       datetime:{
        type: Datatypes.DATE,
        allowNull:false
       },

       description:{
        type: Datatypes.STRING,
        allowNull:false

       },

       resolved:{
        type:Datatypes.BOOLEAN,
        allowNull:false
       }
    });
    Alert.associate =(models) =>{
    Alert.belongsTo(models.HealthRecord);
    };

    return Alert
}