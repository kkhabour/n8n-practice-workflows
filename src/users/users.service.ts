import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./user.entity";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>
  ) {}

  // ❌ Issue 1: N+1 query problem
  async getAllUsersWithPosts() {
    const users = await this.userRepository.find();
    for (const user of users) {
      user.posts = await this.userRepository.createQueryBuilder().relation(User, "posts").of(user).loadMany();
    }
    return users;
  }

  // ❌ Issue 2: SQL injection vulnerability (raw query)
  async findByEmail(email: string) {
    return this.userRepository.query(`SELECT * FROM users WHERE email = '${email}'`);
  }

  // ❌ Issue 3: No error handling for duplicate entries
  async createUser(email: string, password: string) {
    const user = this.userRepository.create({ email, password });
    return this.userRepository.save(user);
  }

  // ❌ Issue 4: Password comparison without bcrypt
  async validatePassword(user: any, password: string) {
    return user.password === password; // Timing attack vulnerability!
  }
}
