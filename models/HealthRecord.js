module.exports = (sequelize,Datatypes) =>{
    const HealthRecord = sequelize.define ("HealthRecord", {
        value:{
        type: Datatypes.INTEGER,
        allowNull:false
       },

       date:{
        type:Datatypes.DATE,
        allowNull:false
       }
    });
    HealthRecord.associate = (models) =>{
    HealthRecord.belongsTo(models.Patient);
    HealthRecord.hasMany(models.Alert);
    };
    return HealthRecord
};