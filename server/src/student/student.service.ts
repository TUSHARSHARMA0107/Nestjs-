/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';



@Injectable()
export class StudentService {
      private students=[
            {id:1,name:'tushar',age:22},
            {id:2,name:'john',age:25},
            {id:3,name:'jane',age:23},
            {id:4,name:'bob',age:24},
      ]



      ///get method
      getAllStudents(){
            return this.students
      }

      getStudentById(id:number){
            const student = this.students.find((s)=>s.id===id);
            
            if(!student) throw new NotFoundException('Student not found')
            return student;
      }


//post method
createStudent(data:{name: string; age:number}){
      const newStudent ={
            id:Date.now(),
            ...data,
      };
      this.students.push(newStudent);
      return newStudent;
}

// put method
   updateStudent(id: number, data: {name: string; age: number}){
        const index = this.students.findIndex((s) => s.id === id);
        if(index === -1) throw new NotFoundException('Student not found!');
        this.students[index] = { id, ...data};
        return this.students[index];
    }

//path method 
///partial make the properties optional like the  now the upadte would be made without requiring whole information 
patchStudent(id:number,data:Partial<{name: string; age:number}>){
      const student =this.getStudentById(id);
      Object.assign(student,data);
      return student;
}

//delete method 
//splice removes the element from the array
deleteStudent(id:number){
      const index=this.students.findIndex((s)=>s.id===id);
      if(index===-1) throw new NotFoundException('student not found!');
      const deleted= this.students.splice(index,1)
      //1 used to show like only the match index value should be removed and if i add 2 then this will mean that all data from index mentioned and next to it if there are any 
      return{message:"Student data remove successfully",student:deleted[0]};
}





}