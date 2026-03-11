package com.example.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.backend.model.Student;
import com.example.backend.repository.StudentRepository;

@RestController
@RequestMapping("/students")
@CrossOrigin("*")
public class StudentController {

    @Autowired
    private StudentRepository repository;

    @GetMapping
    public List<Student> getAllStudents(){
        return repository.findAll();
    }

    @PostMapping
    public Student createStudent(@RequestBody Student student){
        return repository.save(student);
    }

    @DeleteMapping("/{id}")
    public void deleteStudent(@PathVariable Long id){
        repository.deleteById(id);
    }
        @PutMapping("/{id}")
        public Student updateStudent(@PathVariable Long id, @RequestBody Student newStudent) {

            Student student = repository.findById(id).orElseThrow();

            student.setName(newStudent.getName());
            student.setEmail(newStudent.getEmail());
            student.setCourse(newStudent.getCourse());

            return repository.save(student);
        }
    }
