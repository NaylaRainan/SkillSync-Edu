const Sequelize = require('sequelize');

module.exports = function(sequelize, DataTypes) {
  return sequelize.define('subscription', {
    id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true
    },
    subscription_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    entity: {
      type: "REGCLASS",
      allowNull: false
    },
    filters: {
      type: DataTypes.ARRAY(DataTypes.TEXT), 
      allowNull: false,
      defaultValue: []
    },
    claims: {
      type: DataTypes.JSONB,
      allowNull: false
    },
    claims_role: {
      type: "REGROLE",
      allowNull: false
    },
    action_filter: {
      type: DataTypes.TEXT,
      allowNull: true,
      defaultValue: "*"
    },
    selected_columns: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      allowNull: true
    }
  }, {
    sequelize,
    tableName: 'subscription',
    schema: 'realtime',
    hasTrigger: true,
    timestamps: true,
    underscored: true,
    indexes: [
      {
        name: "ix_realtime_subscription_entity",
        fields: ["entity"] 
      },
      {
        name: "pk_subscription",
        unique: true,
        fields: ["id"] 
      },
      {
        name: "subscription_subscription_id_entity_filters_action_filter_selec",
        unique: true,
        fields: ["subscription_id", "entity", "filters", "action_filter"] // PERBAIKAN: Format gabungan array string langsung
      },
    ]
  });
};
