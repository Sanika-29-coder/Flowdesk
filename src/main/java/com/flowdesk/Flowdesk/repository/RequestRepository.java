package com.flowdesk.Flowdesk.repository;

import com.flowdesk.Flowdesk.entity.Request;
import com.flowdesk.Flowdesk.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RequestRepository extends JpaRepository<Request, Long> {

    // Requests submitted by an employee
    List<Request> findByUser(User user);

    // Pending requests for managers to review
    List<Request> findByStatus(String status);
    
   
    
}
