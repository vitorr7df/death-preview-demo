import { DataTypes, Model, Optional } from 'sequelize'
import { sequelize } from '..'
import { UserModel } from './User'

interface AnalysisAttributes {
  id: string
  userId?: string | null
  type: 'complete' | 'quick'
  fullName: string
  resultJson: object
  createdAt?: Date
  updatedAt?: Date
}

type AnalysisCreationAttributes = Optional<AnalysisAttributes, 'id' | 'userId' | 'createdAt' | 'updatedAt'>

export class AnalysisModel extends Model<AnalysisAttributes, AnalysisCreationAttributes> implements AnalysisAttributes {
  public id!: string
  public userId!: string | null
  public type!: 'complete' | 'quick'
  public fullName!: string
  public resultJson!: object
  public readonly createdAt!: Date
  public readonly updatedAt!: Date
}

AnalysisModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    type: {
      type: DataTypes.ENUM('complete', 'quick'),
      allowNull: false
    },
    fullName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    resultJson: {
      type: DataTypes.JSONB,
      allowNull: false
    }
  },
  {
    sequelize,
    tableName: 'analyses'
  }
)

UserModel.hasMany(AnalysisModel, { foreignKey: 'userId', as: 'analyses' })
AnalysisModel.belongsTo(UserModel, { foreignKey: 'userId', as: 'user' })


