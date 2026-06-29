/* eslint-disable prettier/prettier */
import {Entity, Column, PrimaryGeneratedColumn} from 'typeorm';

@Entity()
export class Employee{
      @PrimaryGeneratedColumn()
      Id:number | undefined;

      @Column()
      name:string;

      @Column()
      position:string;

      @Column()
      department:string;
}