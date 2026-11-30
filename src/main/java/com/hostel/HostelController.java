package com.hostel;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/v1/hostel-students")
@CrossOrigin
public class HostelController {
    private final HostelRepository repo;

    public HostelController(HostelRepository repo) { this.repo = repo; }

    @GetMapping
    public List<HostelStudent> all() { return repo.findAll(); }

    @GetMapping("/{id}")
    public HostelStudent one(@PathVariable Integer id) {
        return repo.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student ID not found"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public HostelStudent add(@RequestBody HostelStudent student) { return save(student); }

    @PutMapping("/{id}")
    public HostelStudent update(@PathVariable Integer id, @RequestBody HostelStudent student) {
        if (!repo.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student ID not found");
        student.setStudentId(id);
        return save(student);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Integer id) {
        if (!repo.existsById(id)) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student ID not found");
        repo.deleteById(id);
    }

    @GetMapping("/room")
    public List<HostelStudent> room(@RequestParam String roomNo) { return repo.findByRoomNumberIgnoreCase(roomNo); }

    @GetMapping("/pending")
    public List<HostelStudent> pending() { return repo.findByPendingFeesGreaterThan(BigDecimal.ZERO); }

    @GetMapping("/search")
    public List<HostelStudent> search(@RequestParam String name) { return repo.findByStudentNameContainingIgnoreCase(name); }

    @GetMapping("/reports/paid")
    public List<HostelStudent> paidReport() { return repo.findByPendingFeesLessThanEqual(BigDecimal.ZERO); }

    @GetMapping("/reports/unpaid")
    public List<HostelStudent> unpaidReport() { return repo.findByPendingFeesGreaterThan(BigDecimal.ZERO); }

    @GetMapping("/reports/rooms")
    public List<HostelStudent> roomsReport() { return repo.findAllByOrderByRoomNumberAscStudentNameAsc(); }

    private HostelStudent save(HostelStudent student) {
        if (student.getStudentName() == null || student.getStudentName().isBlank()
                || student.getRoomNumber() == null || student.getRoomNumber().isBlank()
                || student.getAdmissionDate() == null
                || student.getTotalFees() == null || student.getFeesPaid() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Please enter all student details");
        }
        if (student.getTotalFees().compareTo(BigDecimal.ZERO) < 0
                || student.getFeesPaid().compareTo(BigDecimal.ZERO) < 0
                || student.getFeesPaid().compareTo(student.getTotalFees()) > 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Fees must be non-negative and fees paid cannot exceed total fees");
        }
        student.setPendingFees(student.getTotalFees().subtract(student.getFeesPaid()));
        return repo.save(student);
    }
}
