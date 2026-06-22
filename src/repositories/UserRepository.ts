import { User } from '../models/user';
import { IUserRepository } from './interfaces/IUserRepository';
import { DatabaseConnection } from '../config/DatabaseConnection';

export class UserRepository implements IUserRepository {
    private db: DatabaseConnection;

    constructor() {
        this.db = DatabaseConnection.getInstance();
    }

    async save(user: User): Promise<User> {
        this.db.saveUser(user);
        return user;
    }

    async findById(id: string): Promise<User | undefined> {
        return this.db.findUserById(id);
    }

    async findByEmail(email: string): Promise<User | undefined> {
        return this.db.findUserByEmail(email);
    }

    async findAll(): Promise<User[]> {
        return this.db.getAllUsers();
    }

    async update(user: User): Promise<User> {
        // En esta implementación simple, actualizamos el usuario
        // Para un sistema real, haríamos una operación más robusta
        const existingUser = await this.findById(user.id);
        if (existingUser) {
            // Simulamos actualización
            this.db.saveUser(user);
        }
        return user;
    }

    async delete(id: string): Promise<boolean> {
        // Implementación simplificada para este ejercicio
        return true;
    }
}