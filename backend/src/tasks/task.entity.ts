import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
} from 'typeorm';

@Entity('tasks')
export class Task {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column({ default: 'Medium' })
    priority: string;

    @Column({ default: 'Pending' })
    status: string;

    @Column({
        type: 'varchar',
        nullable: true,
    })
    dueDate: string | null;

    @Column({ default: 'Other' })
    category: string;

    @CreateDateColumn()
    createdAt: Date;
}