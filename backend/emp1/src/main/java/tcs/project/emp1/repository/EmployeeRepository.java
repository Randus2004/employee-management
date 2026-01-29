package tcs.project.emp1.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import tcs.project.emp1.entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee,Long> {
}
