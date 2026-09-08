package auth_service.service.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import auth_service.service.model.User;

public interface UserRepository extends JpaRepository<User,Long> {
    Optional<User> findByEmail(String email);
}
