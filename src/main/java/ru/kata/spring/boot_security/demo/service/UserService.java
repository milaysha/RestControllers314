package ru.kata.spring.boot_security.demo.service;

import ru.kata.spring.boot_security.demo.entity.User;
import java.util.List;
import java.util.Set;

public interface UserService {
    User findUserById(Long userId);

    List<User> allUsers();

    boolean saveUser(User user, Set<Long> roleIds);

    boolean deleteUser(Long userId);

    User updateUser(User user, Set<Long> roleIds);
}
