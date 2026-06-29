import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class AppService {
  private users: any[] = [];

  getHello(): string {
    return 'Hello World!';
  }

  findByIdentifier(identifier: string) {
    return this.users.find(u => u.identifier === identifier);
  } 

  create(data: any) {
    const newUser = {
      id: uuidv4(),
      identifier: data.identifier || uuidv4(),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.users.push(newUser);
    return newUser;
  }
}
