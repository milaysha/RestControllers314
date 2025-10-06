package ru.kata.spring.boot_security.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import ru.kata.spring.boot_security.demo.entity.Role;
import ru.kata.spring.boot_security.demo.entity.User;
import ru.kata.spring.boot_security.demo.service.RoleService;
import ru.kata.spring.boot_security.demo.service.UserService;

import java.security.Principal;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
public class AdminRestController {

    private final UserService userService;
    private final RoleService roleService;

    @Autowired
    public AdminRestController(UserService userService, RoleService roleService) {
        this.userService = userService;
        this.roleService = roleService;
    }

    // Получить список всех юзеров
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.allUsers();
    }

    // Получить одного юзера по фйди
    @GetMapping("/users/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        try {
            User user = userService.findUserById(id);
            return ResponseEntity.ok(user);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Добавить нового юзера
    @PostMapping("/users")
    public ResponseEntity<String> addUser(@RequestBody User user) {
        try {
            Set<Long> roleIds = user.getRoleIds(); // теперь есть метод
            boolean saved = userService.saveUser(user, roleIds);
            if (saved)
                return ResponseEntity.ok("Пользователь успешно добавлен");
            else
                return ResponseEntity.badRequest().body("Пользователь с таким username уже существует");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body("Ошибка при сохранении пользователя: " + e.getMessage());
        }
    }

    // Обновить юзера
    @PutMapping("/users")
    public ResponseEntity<User> updateUser(@RequestBody User user) {
        try {
            Set<Long> roleIds = user.getRoles().stream()
                    .map(Role::getId)
                    .collect(Collectors.toSet());

            User updatedUser = userService.updateUser(user, roleIds);
            return ResponseEntity.ok(updatedUser);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // Удалить юзера
    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        try {
            userService.deleteUser(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Получить список всех ролес
    @GetMapping("/roles")
    public List<Role> getAllRoles() {
        return roleService.findAllRoles();
    }
}
