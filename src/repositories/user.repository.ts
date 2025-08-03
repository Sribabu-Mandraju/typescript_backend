import { User } from '../models/user.model';
import { CreateUserDto } from '../validators/user.validator';

export class UserRepository {
  async create(userData: CreateUserDto) {
    const user = new User(userData);
    return await user.save();
  }

  async findByEmail(email: string) {
    return await User.findOne({ email });
  }

  async findAll() {
    return await User.find().select('-password');
  }
}