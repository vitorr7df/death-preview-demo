import { DataTypes, Model, Optional } from 'sequelize'
import { sequelize } from '..'

interface UserAttributes {
  id: string
  email: string
  name: string
  picture?: string | null
  googleId: string
  createdAt?: Date
  updatedAt?: Date
}

type UserCreationAttributes = Optional<UserAttributes, 'id' | 'picture' | 'createdAt' | 'updatedAt'>

export class UserModel extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: string
  public email!: string
  public name!: string
  public picture!: string | null
  public googleId!: string
  public readonly createdAt!: Date
  public readonly updatedAt!: Date
}

UserModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    picture: {
      type: DataTypes.STRING,
      allowNull: true
    },
    googleId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    }
  },
  {
    sequelize,
    tableName: 'users'
  }
)


