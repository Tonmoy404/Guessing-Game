import { CreateDateColumn } from "typeorm";
import { UpdateDateColumn } from "typeorm";
import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity("users")
export class User {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    email: string;

    @Column()
    username: string;

    @Column()
    hashcode: string;

    @Column()
    is_active: boolean;

    @CreateDateColumn({ type: "timestamptz" })
    created_at: Date;

    @UpdateDateColumn({ type: "timestamptz" })
    updated_at: Date;
}
