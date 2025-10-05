
package ru.kata.spring.boot_security.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import ru.kata.spring.boot_security.demo.entity.User;
import ru.kata.spring.boot_security.demo.service.RoleService;
import ru.kata.spring.boot_security.demo.service.UserService;
import ru.kata.spring.boot_security.demo.service.UserServiceImp;

import javax.validation.Valid;
import java.util.Set;

@Controller
@RequestMapping("/admin")
public class AdminController {
    private final UserService userService;
    private final RoleService roleService;

    @Autowired
    public AdminController(UserService userService, RoleService roleService) {
        this.userService = userService;
        this.roleService = roleService;
    }


    @GetMapping
    public String userList(Model model) {
        model.addAttribute("allUsers", userService.allUsers());
        model.addAttribute("roles", roleService.findAllRoles()); // добавляем список всех ролей
        return "admin";
    }

    @PostMapping("/delete")
    public String deleteUser(@RequestParam Long userId) {
        userService.deleteUser(userId);
        return "redirect:/admin";
    }

    @GetMapping("/{userId}")
    public String editUserPage(@PathVariable Long userId, Model model) {
        User user = userService.findUserById(userId);
        model.addAttribute("userForm", user);
        model.addAttribute("roles", roleService.findAllRoles());
        return "admin-user";
    }

    @PostMapping("/update")
    public String updateUser(@ModelAttribute("userForm") @Valid User userForm,
                             BindingResult bindingResult,
                             @RequestParam Set<Long> roleIds,
                             Model model) {
        if (bindingResult.hasErrors()) {
            model.addAttribute("roles", roleService.findAllRoles());
            return "admin-user";
        }
        if (!userForm.getPassword().equals(userForm.getPasswordConfirm())) {
            model.addAttribute("passwordError", "Пароли не совпадают");
            model.addAttribute("roles", roleService.findAllRoles());
            return "admin-user";
        }
        userService.updateUser(userForm, roleIds);
        return "redirect:/admin";
    }

    @GetMapping("/add")
    public String addUserPage(Model model) {
        model.addAttribute("userForm", new User());
        model.addAttribute("roles", roleService.findAllRoles());
        return "registration";
    }

    @PostMapping("/add")
    public String addUser(@ModelAttribute("userForm") @Valid User userForm,
                          BindingResult bindingResult,
                          @RequestParam Set<Long> roleIds,
                          Model model) {
        if (bindingResult.hasErrors()) {
            model.addAttribute("roles", roleService.findAllRoles());
            return "registration";
        }
        if (!userForm.getPassword().equals(userForm.getPasswordConfirm())) {
            model.addAttribute("passwordError", "Пароли не совпадают");
            model.addAttribute("roles", roleService.findAllRoles());
            return "registration";
        }
        if (!userService.saveUser(userForm, roleIds)) {
            model.addAttribute("usernameError", "Пользователь с таким именем уже существует");
            model.addAttribute("roles", roleService.findAllRoles());
            return "registration";
        }
        return "redirect:/admin";
    }
}
