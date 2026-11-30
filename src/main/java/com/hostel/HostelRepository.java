package com.hostel;

import org.springframework.data.jpa.repository.JpaRepository;
import java.math.BigDecimal;
import java.util.List;

public interface HostelRepository extends JpaRepository<HostelStudent, Integer> {
    List<HostelStudent> findByRoomNumberIgnoreCase(String roomNumber);
    List<HostelStudent> findByPendingFeesGreaterThan(BigDecimal amount);
    List<HostelStudent> findByPendingFeesLessThanEqual(BigDecimal amount);
    List<HostelStudent> findByStudentNameContainingIgnoreCase(String name);
    List<HostelStudent> findAllByOrderByRoomNumberAscStudentNameAsc();
}
