"use strict";
const { Model } = require("sequelize");
// module.exports = (sequelize, DataTypes) => {
//   // class Project extends Model {
//   //   /**
//   //    * Helper method for defining associations.
//   //    * This method is not a part of Sequelize lifecycle.
//   //    * The `models/index` file will call this method automatically.
//   //    */
//   //   static associate(models) {
//   //     // define association here
//   //   }
//   // }
//   // Project.init({
//   //   title: DataTypes.STRING,
//   //   description: DataTypes.STRING,
//   //   status: DataTypes.STRING,
//   //   userId: DataTypes.INTEGER
//   // }, {
//   //   sequelize,
//   //   modelName: 'Project',
//   // });
//   // return Project;
//   // /////////////////////
//   // //////////////////////

//   const Project = sequelize.define(
//     "Project",
//     {
//       id: {
//         allowNull: false,
//         autoIncrement: true,
//         primaryKey: true,
//         type: DataTypes.INTEGER,
//       },
//       title: {
//         type: DataTypes.STRING,
//         allowNull: false,
//       },
//       description: {
//         type: DataTypes.TEXT,
//         allowNull: true,
//       },
//       status: {
//         type: DataTypes.ENUM("active", "inactive", "completed"),
//         defaultValue: "active",
//       },
//       userId: {
//         type: DataTypes.INTEGER,
//         allowNull: false,
//       },
//       createdAt: {
//         allowNull: false,
//         type: DataTypes.DATE,
//       },
//       updatedAt: {
//         allowNull: false,
//         type: DataTypes.DATE,
//       },
//       deletedAt: {
//         type: DataTypes.DATE,
//       },
//     },
//     {
//       paranoid: true,
//       freezeTableName: true,
//       modelName: "Project",
//     },
//   );

//   Project.associate = (models) => {
//     Project.belongsTo(models.User, { foreignKey: "userId", as: "owner" });
//   };
//   return Project;
// };

("use strict");

module.exports = (sequelize, DataTypes) => {
  const Project = sequelize.define(
    "Project",
    {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM("active", "inactive", "completed"),
        defaultValue: "active",
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      createdAt: {
        allowNull: false,
        type: DataTypes.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: DataTypes.DATE,
      },
      deletedAt: {
        type: DataTypes.DATE,
      },
    },
    {
      paranoid: true,
      freezeTableName: true,
      modelName: "Project",
    },
  );

  Project.associate = (models) => {
    Project.belongsTo(models.User, { foreignKey: "userId", as: "owner" });
  };

  return Project;
};
