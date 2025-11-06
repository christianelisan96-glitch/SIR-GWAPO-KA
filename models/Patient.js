module.exports = (sequelize,Datatypes) =>{
    const Patient = sequelize.define ("Patient", {
        name: {
            type: Datatypes.STRING,
            allowNull: false
        },

       dateofbirth:{
        type: Datatypes.DATE,
        allowNull:false
       },

       gender:{
        type: Datatypes.STRING,
        allowNull:false

       },

       contactInfo:{
        type:Datatypes.STRING,
        allowNull:false
       }
    });
    //Patient has many HealthRecord
    Patient.associate = (models) =>{
        Patient.hasMany(models.HealthRecord);
    }
    return Patient;
};