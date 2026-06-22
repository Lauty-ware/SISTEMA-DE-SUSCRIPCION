import { User } from '../models/user';
import { IUserRepository } from '../repositories/interfaces/IUserRepository';

export class UserService {
    constructor(private userRepository: IUserRepository) {}

    async registerUser(name: string, email: string, password: string): Promise<User> {
        // Validar que el email no esté registrado
        const existingUser = await this.userRepository.findByEmail(email);
        if (existingUser) {
            throw new Error('Email already registered');
        }

        const user = new User(name, email, password);
        await this.userRepository.save(user);
        return user;
    }

    async getUser(id: string): Promise<User | undefined> {
        return this.userRepository.findById(id);
    }

    async getUserByEmail(email: string): Promise<User | undefined> {
        return this.userRepository.findByEmail(email);
    }

    async getAllUsers(): Promise<User[]> {
        return this.userRepository.findAll();
    }
}