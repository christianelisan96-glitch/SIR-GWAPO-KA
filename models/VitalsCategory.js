module.exports = (sequelize,Datatypes) =>{
    const VitalsCategory = sequelize.define ("VitalsCategory", {
        description: {
            type: Datatypes.STRING,
            allowNull: false
        },

       unit:{
        type: Datatypes.STRING,
        allowNull:false
       },

       
    })
VitalsCategory.associate = (models) => {
     VitalsCategory.hasMany(models.HealthRecord);
};

    return VitalsCategory
};