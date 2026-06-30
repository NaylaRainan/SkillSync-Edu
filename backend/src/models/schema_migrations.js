const Sequelize = require('sequelize');

module.exports = function(sequelize, DataTypes) {
  return sequelize.define('schema_migrations', {
    version: {
      type: DataTypes.STRING(255),
      allowNull: false
    }
  }, {
    sequelize,
    tableName: 'schema_migrations',
    schema: 'auth',
    timestamps: false,
    underscored: true,
    indexes: [
      {
        name: "schema_migrations_pkey",
        unique: true,
        fields: ["version"] 
      },
    ]
  });
};
